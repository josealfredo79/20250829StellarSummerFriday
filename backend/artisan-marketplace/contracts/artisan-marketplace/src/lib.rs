#![no_std]

use soroban_sdk::{contract, contractimpl, log, Env, Address, String};

// --- Módulos del Contrato ---
mod certifications;
mod orders;
mod producers;
mod products;
mod storage;
mod types;

// --- Importaciones de Tipos y Claves ---
use crate::storage::DataKey;
use crate::types::{
    Certification, CertificationType, 
    ProductCategory, ProductStatus, Producer, Product, Order,
};

#[contract]
pub struct ArtisanMarketplace;

#[contractimpl]
impl ArtisanMarketplace {
    /// Elimina un producto del marketplace (solo productor original)
    pub fn delete_product(env: Env, producer: Address, product_id: u32) {
        products::delete_product(env, producer, product_id);
    }
    // ============ INICIALIZACIÓN Y CONFIGURACIÓN ============

    /// Inicializa el contrato con un administrador y valores por defecto.
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("El contrato ya ha sido inicializado");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::ProductCounter, &0u32);
        env.storage().instance().set(&DataKey::OrderCounter, &0u32);
        env.storage().instance().set(&DataKey::CertificationCounter, &0u32);


        // Configuración de comisiones y regalías (en puntos básicos, ej. 250 = 2.5%)
        env.storage().instance().set(&DataKey::MarketplaceFeePercentage, &250u32); // Comisión del marketplace
        env.storage().instance().set(&DataKey::MinRoyaltyPercentage, &100u32); // Regalía mínima 1%
        env.storage().instance().set(&DataKey::MaxRoyaltyPercentage, &2000u32); // Regalía máxima 20%

        log!(&env, "Marketplace inicializado. Admin: {}", admin);
    }

    /// Establece la dirección del token para las transferencias (solo admin).
    pub fn set_token(env: Env, admin: Address, token: Address) {
        let current_admin = env.storage().instance().get(&DataKey::Admin).expect("Admin no inicializado");
        if admin != current_admin {
            panic!("No autorizado, solo el admin puede establecer el token");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::TokenAddress, &token);
    }

    // ============ GESTIÓN DE PRODUCTORES ============

    /// Registra un nuevo productor en el marketplace.
    pub fn register_producer(
        env: Env,
        producer_id: Address,
        name: String,
        bio: String,
        location: String,
    ) {
        producers::register_producer(env, producer_id, name, bio, location);
    }

    /// Verifica a un productor (solo admin).
    pub fn verify_producer(env: Env, admin: Address, producer_id: Address) {
        producers::verify_producer(env, admin, producer_id);
    }

    /// Obtiene los detalles de un productor.
    pub fn get_producer(env: Env, producer_id: Address) -> Producer {
        producers::get_producer(env, producer_id)
    }

    // ============ GESTIÓN DE PRODUCTOS ============

    /// Crea un nuevo producto asociado a un productor.
    pub fn create_product(
        env: Env,
        producer: Address,
        name: String,
        description: String,
        price: u64,
        quantity: u32,
        category: ProductCategory,
    ) -> u32 {
        products::create_product(env, producer, name, description, price, quantity, category)
    }

    /// Actualiza el estado de un producto (ej. Activo, Inactivo).
    pub fn update_product_status(
        env: Env,
        producer: Address,
        product_id: u32,
        new_status: ProductStatus,
    ) {
        products::update_product_status(env, producer, product_id, new_status);
    }

    /// Establece el porcentaje de regalía para un producto en reventa.
    pub fn set_product_royalty(
        env: Env,
        producer: Address,
        product_id: u32,
        royalty_percentage: u32,
    ) {
        products::set_product_royalty(env, producer, product_id, royalty_percentage);
    }

    /// Obtiene los detalles de un producto.
    pub fn get_product(env: Env, product_id: u32) -> Product {
        products::get_product(env, product_id)
    }

    // ============ GESTIÓN DE ÓRDENES Y COMPRAS ============

    /// Crea una orden de compra para un producto.
    pub fn create_order(env: Env, buyer: Address, product_id: u32, quantity: u32) -> u32 {
        orders::create_order(env, buyer, product_id, quantity)
    }

    /// Confirma una orden y procesa la transferencia de fondos y propiedad.
    pub fn confirm_order(env: Env, order_id: u32, seller: Address, buyer: Address) {
        orders::confirm_order_and_transfer(env, order_id, seller, buyer);
    }

    /// Obtiene los detalles de una orden.
    pub fn get_order(env: Env, order_id: u32) -> Order {
        orders::get_order(env, order_id)
    }

    // ============ GESTIÓN DE CERTIFICACIONES ============

    /// Emite una certificación para un producto (solo admin).
    pub fn issue_certification(
        env: Env,
        admin: Address,
        product_id: u32,
        cert_type: CertificationType,
        details: String,
    ) -> u32 {
        certifications::issue_certification(env, admin, product_id, cert_type, details)
    }

    /// Obtiene los detalles de una certificación específica.
    pub fn get_certification(env: Env, cert_id: u32) -> Certification {
        certifications::get_certification(env, cert_id)
    }

    /// Obtiene todas las certificaciones para un producto.
    pub fn get_prod_certs(env: Env, product_id: u32) -> soroban_sdk::Vec<u32> {
        certifications::get_product_certifications(env, product_id)
    }

    // ============ GETTERS PÚBLICOS PARA CONFIGURACIÓN ============

    /// Obtiene la dirección del administrador del marketplace.
    pub fn get_admin(env: Env) -> Address {
        env.storage().instance().get(&DataKey::Admin).expect("Admin no inicializado")
    }

    /// Obtiene el porcentaje mínimo de regalía.
    pub fn get_min_royalty(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::MinRoyaltyPercentage).expect("No configurado")
    }
}

#[cfg(test)]
mod test;



