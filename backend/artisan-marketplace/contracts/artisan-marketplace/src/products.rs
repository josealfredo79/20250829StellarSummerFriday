/// Elimina un producto del storage, solo el productor puede hacerlo
pub fn delete_product(env: Env, producer: Address, product_id: u32) {
    producer.require_auth();
    let product: Product = env.storage().persistent().get(&DataKey::Product(product_id)).expect("Producto no encontrado");
    if product.producer_id != producer {
        panic!("No autorizado, solo el productor puede eliminar el producto");
    }
    env.storage().persistent().remove(&DataKey::Product(product_id));
    log!(&env, "Producto {} eliminado por el productor {}", product_id, producer);
}
use soroban_sdk::{log, Env, Address, String, Vec};
use crate::storage::DataKey;
use crate::types::{Product, ProductCategory, ProductStatus, Producer, RoyaltyInfo};

pub fn create_product(
    env: Env,
    producer: Address,
    name: String,
    description: String,
    price: u64,
    quantity: u32,
    category: ProductCategory,
) -> u32 {
    producer.require_auth();
    if !env.storage().persistent().has(&DataKey::Producer(producer.clone())) {
        panic!("Productor no encontrado");
    }

    let mut product_counter: u32 = env.storage().instance().get(&DataKey::ProductCounter).unwrap_or(0);
    product_counter += 1;

    let _producer_data: Producer = env.storage().persistent().get(&DataKey::Producer(producer.clone())).unwrap();

    let producer_clone = producer.clone();
    let product = Product {
        id: product_counter,
        name: name.clone(),
        description,
        category,
        price,
        quantity_available: quantity,
        producer_id: producer,
        status: ProductStatus::Active,
        created_at: env.ledger().timestamp(),
        updated_at: env.ledger().timestamp(),
        current_owner: producer_clone.clone(),
        is_resale: false,
        total_sales: 0,
        royalty_info: RoyaltyInfo {
            original_producer: producer_clone,
            royalty_percentage: 0,
            total_resales: 0,
            total_royalties_paid: 0,
        },
        // Campos adicionales con valores por defecto
        subcategory: String::from_str(&env, ""),
        tags: Vec::new(&env),
        producer_name: String::from_str(&env, ""), // Se podría obtener del perfil del productor
        producer_location: String::from_str(&env, ""), // Se podría obtener del perfil del productor
        producer_contact: String::from_str(&env, ""), // Se podría obtener del perfil del productor
        currency: String::from_str(&env, "XLM"),
        unit_type: String::from_str(&env, "unidad"),
        certifications: Vec::new(&env),
        is_organic: false,
        is_handmade: false,
        is_fair_trade: false,
        materials: Vec::new(&env),
        production_time: String::from_str(&env, ""),
        care_instructions: String::from_str(&env, ""),
        shipping_info: String::from_str(&env, ""),
        images: Vec::new(&env),
        videos: Vec::new(&env),
        rating: 0,
        reviews_count: 0,
    };

    env.storage().persistent().set(&DataKey::Product(product_counter), &product);
    env.storage().instance().set(&DataKey::ProductCounter, &product_counter);

    log!(&env, "Producto creado: {}", name);
    product_counter
}

pub fn update_product_status(
    env: Env,
    producer: Address,
    product_id: u32,
    new_status: ProductStatus,
) {
    producer.require_auth();
    let mut product: Product = env.storage().persistent().get(&DataKey::Product(product_id)).expect("Producto no encontrado");

    if product.producer_id != producer {
        panic!("No autorizado, solo el productor puede actualizar el estado");
    }

    product.status = new_status;
    product.updated_at = env.ledger().timestamp();
    env.storage().persistent().set(&DataKey::Product(product_id), &product);
    log!(&env, "Estado del producto {} actualizado a {:?}", product_id, product.status);
}

pub fn get_product(env: Env, product_id: u32) -> Product {
    env.storage().persistent().get(&DataKey::Product(product_id)).expect("Producto no encontrado")
}

pub fn set_product_royalty(
    env: Env,
    producer: Address,
    product_id: u32,
    royalty_percentage: u32,
) {
    producer.require_auth();

    let min_royalty: u32 = env.storage().instance().get(&DataKey::MinRoyaltyPercentage).unwrap_or(100);
    let max_royalty: u32 = env.storage().instance().get(&DataKey::MaxRoyaltyPercentage).unwrap_or(2000);

    if royalty_percentage < min_royalty || royalty_percentage > max_royalty {
        panic!("Porcentaje de regalía fuera del rango permitido");
    }

    let mut product: Product = env.storage().persistent().get(&DataKey::Product(product_id)).expect("Producto no encontrado");

    if product.producer_id != producer {
        panic!("Solo el productor original puede establecer regalías");
    }

    product.royalty_info.royalty_percentage = royalty_percentage;
    env.storage().persistent().set(&DataKey::Product(product_id), &product);
    log!(&env, "Regalía establecida para el producto {} en {}bp", product_id, royalty_percentage);
}


