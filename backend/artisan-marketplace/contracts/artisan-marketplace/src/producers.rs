use soroban_sdk::{log, Env, Address, String, Vec};
use crate::storage::DataKey;
use crate::types::Producer;

pub fn register_producer(
    env: Env,
    producer_id: Address,
    name: String,
    bio: String,
    location: String,
) {
    producer_id.require_auth();
    if env.storage().persistent().has(&DataKey::Producer(producer_id.clone())) {
        panic!("Productor ya registrado");
    }

    let producer_data = Producer {
        id: producer_id.clone(),
        name: name.clone(),
        bio,
        location,
        contact_email: String::from_str(&env, ""), // Placeholder
        contact_phone: String::from_str(&env, ""), // Placeholder
        specialties: Vec::new(&env),
        experience_years: 0,
        certifications: Vec::new(&env),
        rating: 0,
        total_products: 0,
        total_sales: 0,
        joined_at: env.ledger().timestamp(),
        verified: false,
    };

    env.storage().persistent().set(&DataKey::Producer(producer_id.clone()), &producer_data);
    log!(&env, "Productor registrado: {}", name);
}


pub fn verify_producer(env: Env, admin: Address, producer_id: Address) {
    admin.require_auth();
    let admin_user = env.storage().instance().get(&DataKey::Admin).expect("Admin no inicializado");
    if admin != admin_user {
        panic!("No autorizado, solo el admin puede verificar productores");
    }

    let mut producer: Producer = env.storage().persistent().get(&DataKey::Producer(producer_id.clone())).expect("Productor no encontrado");
    producer.verified = true;
    env.storage().persistent().set(&DataKey::Producer(producer_id.clone()), &producer);
    log!(&env, "Productor verificado: {}", producer.name);
}

pub fn get_producer(env: Env, producer_id: Address) -> Producer {
    env.storage().persistent().get(&DataKey::Producer(producer_id)).expect("Productor no encontrado")
}

