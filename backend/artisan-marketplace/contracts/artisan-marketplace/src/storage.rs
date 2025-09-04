use soroban_sdk::{Address, String, Vec, contracttype};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum DataKey {
    Admin,
    ProductCounter,
    OrderCounter,
    Product(u32),
    Producer(Address),
    ProducerProducts(Address),
    CategoryProducts(String),
}
