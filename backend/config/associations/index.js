// models/index.js
import { DataTypes } from "sequelize";
import sequelize from "../database.js";

import ClienteModel from "../../../backend/models/Cliente.js"
import ProductoModel from "../../../backend/models//Producto.js";
import MovimientoStockModel from "../../../backend/models//MovimientoStock.js";
import VentaModel from "../../../backend/models//Venta.js";
import VentaDetalleModel from "../../../backend/models/VentaDetalle.js";
import MovimientoCuentaModel from "../../../backend/models/MovimientoCuenta.js";

// Inicialización de modelos
const Cliente = ClienteModel(sequelize, DataTypes);
const Producto = ProductoModel(sequelize, DataTypes);
const MovimientoStock = MovimientoStockModel(sequelize, DataTypes);
const Venta = VentaModel(sequelize, DataTypes);
const VentaDetalle = VentaDetalleModel(sequelize, DataTypes);
const MovimientoCuenta = MovimientoCuentaModel(sequelize, DataTypes);

// Relaciones
Cliente.hasMany(Venta);
Venta.belongsTo(Cliente);

Venta.hasMany(VentaDetalle);
VentaDetalle.belongsTo(Venta);

Producto.hasMany(VentaDetalle);
VentaDetalle.belongsTo(Producto);

Producto.hasMany(MovimientoStock);
MovimientoStock.belongsTo(Producto);

Cliente.hasMany(MovimientoCuenta);
MovimientoCuenta.belongsTo(Cliente);

export {
  sequelize,
  Cliente,
  Producto,
  MovimientoStock,
  Venta,
  VentaDetalle,
  MovimientoCuenta,
};


