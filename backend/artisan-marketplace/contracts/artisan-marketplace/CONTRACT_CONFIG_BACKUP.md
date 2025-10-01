# Backup de configuración y funciones del contrato ArtisanMarketplace

## Parámetros de inicialización
- Admin: Dirección configurada en `DataKey::Admin`
- ProductCounter: `DataKey::ProductCounter`
- OrderCounter: `DataKey::OrderCounter`
- CertificationCounter: `DataKey::CertificationCounter`
- MarketplaceFeePercentage: 250 (2.5%)
- MinRoyaltyPercentage: 100 (1%)
- MaxRoyaltyPercentage: 2000 (20%)
- TokenAddress: configurable por admin

## Funciones públicas expuestas
- initialize
- set_token
- register_producer
- verify_producer
- get_producer
- create_product
- update_product_status
- set_product_royalty
- get_product
- create_order
- confirm_order
- get_order
- issue_certification
- get_certification
- get_prod_certs
- get_admin
- get_min_royalty

## Observaciones
- No existe función pública para eliminar productos (delete_product).
- El almacenamiento usa claves `DataKey` para cada entidad.
- El contrato está modularizado en: certifications, orders, producers, products, storage, types.

---
Este archivo sirve como respaldo para restaurar la configuración y funciones en caso de error de compilación o despliegue tras modificaciones.
