use soroban_sdk::{Address, String, contracttype};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum DataKey {
    // Configuración básica
    Admin,
    TokenAddress,
    ProductCounter,
    OrderCounter,
    CertificationCounter,
    
    // Productos y productores
    Product(u32),
    Producer(Address),
    ProducerProducts(Address),
    CategoryProducts(String),
    
    // Sistema de órdenes y regalías
    Order(u32),
    BuyerOrders(Address),
    SellerOrders(Address),
    ProductHistory(u32), // Historial de ownership
    
    // Certificaciones
    Certification(u32),
    ProductCertifications(u32),
    ProducerCertifications(Address),
    CertifierRegistry(Address),
    
    // Índices para búsquedas eficientes
    ActiveProducts,
    VerifiedProducers,
    ProductsByCategory(String),
    ProducersByLocation(String),
    
    // Sistema de regalías
    RoyaltySettings,
    TotalRoyaltiesPaid(Address), // Total pagado a cada productor
    
    // Métricas y estadísticas
    TotalSales,
    TotalProducts,
    TotalProducers,
    
    // Configuración de fees
    MarketplaceFeePercentage,
    MinRoyaltyPercentage,
    MaxRoyaltyPercentage,
}
