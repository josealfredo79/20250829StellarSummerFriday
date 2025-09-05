use soroban_sdk::{log, Address, Env, String, Vec};
use crate::types::{Certification, CertificationType};
use crate::storage::DataKey;

pub fn issue_certification(
    env: Env,
    admin: Address,
    product_id: u32,
    cert_type: CertificationType,
    details: String,
) -> u32 {
    admin.require_auth();

    let contract_admin: Address = env.storage().instance().get(&DataKey::Admin).expect("Admin no configurado");
    if admin != contract_admin {
        panic!("No autorizado para emitir certificaciones");
    }

    // Verificar que el producto existe
    if !env.storage().persistent().has(&DataKey::Product(product_id)) {
        panic!("Producto no encontrado");
    }

    let mut cert_counter: u32 = env.storage().instance().get(&DataKey::CertificationCounter).unwrap_or(0);
    cert_counter += 1;

    let certification = Certification {
        id: cert_counter,
        product_id,
        cert_type,
        issuer: admin,
        details,
        issued_at: env.ledger().timestamp(),
    };

    env.storage().persistent().set(&DataKey::Certification(cert_counter), &certification);
    env.storage().instance().set(&DataKey::CertificationCounter, &cert_counter);

    let mut product_certs: Vec<u32> = env.storage()
        .persistent()
        .get(&DataKey::ProductCertifications(product_id))
        .unwrap_or_else(|| Vec::new(&env));
    
    product_certs.push_back(cert_counter);
    env.storage().persistent().set(&DataKey::ProductCertifications(product_id), &product_certs);

    log!(&env, "Certificación #{} emitida para producto #{}", cert_counter, product_id);
    cert_counter
}

pub fn get_certification(env: Env, cert_id: u32) -> Certification {
    env.storage()
        .persistent()
        .get(&DataKey::Certification(cert_id))
        .expect("Certificación no encontrada")
}

pub fn get_product_certifications(env: Env, product_id: u32) -> Vec<u32> {
    env.storage()
        .persistent()
        .get(&DataKey::ProductCertifications(product_id))
        .unwrap_or_else(|| Vec::new(&env))
}
