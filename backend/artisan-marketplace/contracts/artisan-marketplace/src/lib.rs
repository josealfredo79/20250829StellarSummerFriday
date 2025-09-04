#![no_std]

use soroban_sdk::{contract, contractimpl, log, Env, Address, String, Vec};

mod types;
mod storage;
mod products;
mod orders;
mod producers;
mod certifications;

use types::{Product, Producer, ProductCategory, ProductStatus};
use storage::DataKey;
use producers as producers_api;
use products as products_api;

#[contract]
pub struct ArtisanMarketplace;

#[contractimpl]
impl ArtisanMarketplace {
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::ProductCounter, &0u32);
        env.storage().instance().set(&DataKey::OrderCounter, &0u32);
        log!(&env, "Artisan Marketplace initialized with admin: {}", admin);
    }

    pub fn register_producer(
        env: Env,
        producer: Address,
        name: String,
        bio: String,
        location: String,
        contact_email: String,
        contact_phone: String,
    ) {
        producer.require_auth();
        if env.storage().persistent().has(&DataKey::Producer(producer.clone())) {
            panic!("Producer already registered");
        }

        let producer_data = Producer {
            id: producer.clone(),
            name: name.clone(),
            bio,
            location,
            contact_email,
            contact_phone,
            specialties: Vec::new(&env),
            experience_years: 0,
            certifications: Vec::new(&env),
            rating: 0,
            total_products: 0,
            total_sales: 0,
            joined_at: env.ledger().timestamp(),
            verified: false,
        };

        env.storage().persistent().set(&DataKey::Producer(producer.clone()), &producer_data);
        env.storage().persistent().set(&DataKey::ProducerProducts(producer.clone()), &Vec::<u32>::new(&env));
        log!(&env, "Producer registered: {}", name);
    }

    pub fn create_product(
        env: Env,
        producer: Address,
        name: String,
        description: String,
        price: u64,
        quantity: u32,
        category: ProductCategory,
        unit_type: String,
    ) -> u32 {
        producer.require_auth();
        if !env.storage().persistent().has(&DataKey::Producer(producer.clone())) {
            panic!("Producer not found");
        }

        let mut product_counter: u32 = env.storage().instance()
            .get(&DataKey::ProductCounter)
            .unwrap_or(0);
        product_counter += 1;

        let producer_data: Producer = env.storage().persistent()
            .get(&DataKey::Producer(producer.clone()))
            .unwrap();

        let product = Product {
            id: product_counter,
            name: name.clone(),
            description,
            category: category.clone(),
            subcategory: String::from_str(&env, ""),
            tags: Vec::new(&env),
            producer_id: producer.clone(),
            producer_name: producer_data.name,
            producer_location: producer_data.location,
            producer_contact: producer_data.contact_email,
            price,
            currency: String::from_str(&env, "XLM"),
            quantity_available: quantity,
            unit_type,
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
            status: ProductStatus::Active,
            created_at: env.ledger().timestamp(),
            updated_at: env.ledger().timestamp(),
            total_sales: 0,
            rating: 0,
            reviews_count: 0,
        };

        env.storage().persistent().set(&DataKey::Product(product_counter), &product);
        env.storage().instance().set(&DataKey::ProductCounter, &product_counter);

        let mut producer_products: Vec<u32> = env.storage().persistent()
            .get(&DataKey::ProducerProducts(producer.clone()))
            .unwrap_or(Vec::new(&env));
        producer_products.push_back(product_counter);
        env.storage().persistent().set(&DataKey::ProducerProducts(producer.clone()), &producer_products);

        let mut category_products: Vec<u32> = env.storage().persistent()
            .get(&DataKey::CategoryProducts(format_category_key(&env, &category)))
            .unwrap_or(Vec::new(&env));
        category_products.push_back(product_counter);
        env.storage().persistent().set(&DataKey::CategoryProducts(format_category_key(&env, &category)), &category_products);

        log!(&env, "Product created: {} by producer: {}", name, producer);
        product_counter
    }

    pub fn get_product(env: Env, product_id: u32) -> Option<Product> {
        env.storage().persistent().get(&DataKey::Product(product_id))
    }

    pub fn get_producer(env: Env, producer: Address) -> Option<Producer> {
        env.storage().persistent().get(&DataKey::Producer(producer))
    }

    pub fn get_producer_products(env: Env, producer: Address) -> Vec<u32> {
        env.storage().persistent()
            .get(&DataKey::ProducerProducts(producer))
            .unwrap_or(Vec::new(&env))
    }

    pub fn update_product_status(env: Env, producer: Address, product_id: u32, new_status: ProductStatus) {
        if let Err(_e) = products_api::update_product_status(&env, &producer, product_id, new_status) {
            panic!("update_product_status failed");
        }
    }

    pub fn verify_producer(env: Env, admin: Address, producer_id: Address) {
        if let Err(_e) = producers_api::verify_producer(&env, &admin, &producer_id) {
            panic!("verify_producer failed");
        }
    }

    pub fn get_product_counter(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::ProductCounter).unwrap_or(0)
    }
}

fn format_category_key(env: &Env, category: &ProductCategory) -> String {
    match category {
        ProductCategory::Artesanias => String::from_str(env, "Artesanias"),
        ProductCategory::ProductosOrganicos => String::from_str(env, "ProductosOrganicos"),
        ProductCategory::Textiles => String::from_str(env, "Textiles"),
        ProductCategory::Joyeria => String::from_str(env, "Joyeria"),
        ProductCategory::Ceramica => String::from_str(env, "Ceramica"),
        ProductCategory::Madera => String::from_str(env, "Madera"),
        ProductCategory::Cuero => String::from_str(env, "Cuero"),
        ProductCategory::Alimentos => String::from_str(env, "Alimentos"),
        ProductCategory::Cosmeticos => String::from_str(env, "Cosmeticos"),
        ProductCategory::Hogar => String::from_str(env, "Hogar"),
        ProductCategory::Arte => String::from_str(env, "Arte"),
        ProductCategory::Otros => String::from_str(env, "Otros"),
    }
}
