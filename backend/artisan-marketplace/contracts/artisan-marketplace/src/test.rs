#![cfg(test)]

// Importaciones necesarias para las pruebas
use crate::{ArtisanMarketplace, ArtisanMarketplaceClient};
use crate::types::{ProductCategory, CertificationType, OrderStatus, ProductStatus};
use crate::storage::DataKey;

use soroban_sdk::{Env, Address, String, testutils::{Address as _}};

/// Crea un entorno de prueba completo: Env, admin, productor, comprador y un cliente del contrato.
fn create_test_env<'a>() -> (Env, Address, Address, Address, ArtisanMarketplaceClient<'a>) {
    let env = Env::default();
    env.mock_all_auths();
    
    let admin = Address::generate(&env);
    let producer = Address::generate(&env);
    let buyer = Address::generate(&env);
    
    // Registra el contrato y obtiene un ID de contrato
    let contract_id = env.register_contract(None, ArtisanMarketplace);
    // Crea un cliente para interactuar con el contrato
    let client = ArtisanMarketplaceClient::new(&env, &contract_id);

    (env, admin, producer, buyer, client)
}

/// Función de ayuda para inicializar el marketplace y un token de prueba.
fn setup_marketplace<'a>(env: &Env, client: &ArtisanMarketplaceClient<'a>, admin: &Address) -> Address {
    client.initialize(admin);
    // Registra un contrato de token para usar en las pruebas.
    let token_address = env.register_stellar_asset_contract(admin.clone());
    // Establece la dirección del token en el contrato principal a través de una llamada pública.
    client.set_token(&admin, &token_address);
    token_address
}

#[test]
fn test_initialization() {
    let (env, admin, _, _, client) = create_test_env();
    setup_marketplace(&env, &client, &admin);
    
    // Verifica que el admin se guardó correctamente usando la función pública.
    let stored_admin = client.get_admin();
    assert_eq!(stored_admin, admin);
    
    // Verifica que las comisiones y regalías por defecto se establecieron.
    let fee = client.get_min_royalty();
    assert_eq!(fee, 100); // 1%
}

#[test]
fn test_producer_registration_and_verification() {
    let (env, admin, producer, _, client) = create_test_env();
    setup_marketplace(&env, &client, &admin);

    // Registra un nuevo productor.
    client.register_producer(
        &producer,
        &String::from_str(&env, "Test Producer"),
        &String::from_str(&env, "Bio"),
        &String::from_str(&env, "Location")
    );

    // Verifica que los datos del productor se guardaron.
    let producer_data_before_verification = client.get_producer(&producer);
    assert_eq!(producer_data_before_verification.name, String::from_str(&env, "Test Producer"));
    assert!(!producer_data_before_verification.verified);

    // El admin verifica al productor.
    client.verify_producer(&admin, &producer);
    
    // Verifica que el estado de verificación cambió.
    let producer_data_after_verification = client.get_producer(&producer);
    assert!(producer_data_after_verification.verified);
}

#[test]
fn test_product_creation_and_royalty_setting() {
    let (env, admin, producer, _, client) = create_test_env();
    setup_marketplace(&env, &client, &admin);
    client.register_producer(
        &producer,
        &String::from_str(&env, "Test Producer"),
        &String::from_str(&env, "Bio"),
        &String::from_str(&env, "Location")
    );

    // Crea un producto.
    let product_id = client.create_product(
        &producer,
        &String::from_str(&env, "Artwork"),
        &String::from_str(&env, "A beautiful piece"),
        &1000,
        &1,
        &ProductCategory::Arte
    );

    // Establece una regalía del 10% para el producto.
    client.set_product_royalty(&producer, &product_id, &1000);

    // Verifica que la información de regalía se guardó correctamente.
    let product = client.get_product(&product_id);
    assert_eq!(product.royalty_info.royalty_percentage, 1000);
}

#[test]
fn test_full_order_and_transfer_workflow() {
    let (env, admin, producer, buyer, client) = create_test_env();
    let token_address = setup_marketplace(&env, &client, &admin);
    
    client.register_producer(
        &producer,
        &String::from_str(&env, "Test Producer"),
        &String::from_str(&env, "Bio"),
        &String::from_str(&env, "Location")
    );
    let product_id = client.create_product(
        &producer,
        &String::from_str(&env, "Artwork"),
        &String::from_str(&env, "A beautiful piece"),
        &1000,
        &1,
        &ProductCategory::Arte
    );

    // El comprador crea una orden.
    let order_id = client.create_order(&buyer, &product_id, &1);
    
    // Se simula que el comprador tiene fondos suficientes acuñando tokens.
    let token_admin_client = soroban_sdk::token::StellarAssetClient::new(&env, &token_address);
    token_admin_client.mint(&buyer, &1000);

    // El vendedor (productor original) y el comprador confirman la orden.
    client.confirm_order(&order_id, &producer, &buyer);

    // Verifica que la orden fue confirmada.
    let order = client.get_order(&order_id);
    assert_eq!(order.status, OrderStatus::Confirmed);

    // Verifica que el producto ahora está vendido y pertenece al comprador.
    let product = client.get_product(&product_id);
    assert_eq!(product.status, ProductStatus::Sold);
    assert_eq!(product.current_owner, buyer);
}

#[test]
fn test_certification_workflow() {
    let (env, admin, producer, _, client) = create_test_env();
    setup_marketplace(&env, &client, &admin);
    client.register_producer(
        &producer,
        &String::from_str(&env, "Test Producer"),
        &String::from_str(&env, "Bio"),
        &String::from_str(&env, "Location")
    );
    let product_id = client.create_product(
        &producer,
        &String::from_str(&env, "Artwork"),
        &String::from_str(&env, "A beautiful piece"),
        &1000,
        &1,
        &ProductCategory::Arte
    );

    // El admin emite una certificación para el producto.
    let cert_id = client.issue_certification(
        &admin,
        &product_id,
        &CertificationType::Handmade,
        &String::from_str(&env, "100% handmade verified")
    );

    // Verifica que la certificación fue creada correctamente.
    let cert = client.get_certification(&cert_id);
    assert_eq!(cert.cert_type, CertificationType::Handmade);
    assert_eq!(cert.details, String::from_str(&env, "100% handmade verified"));

    // Verifica que la certificación está asociada al producto.
    let product_certs = client.get_prod_certs(&product_id);
    assert_eq!(product_certs.len(), 1);
    assert_eq!(product_certs.get(0).unwrap(), cert_id);
}
