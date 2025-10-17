export default (sequelize, DataTypes) => {
  const Venta = sequelize.define('Venta', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tipo_factura: {
      type: DataTypes.ENUM('blanco', 'negro'),
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    pagado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    observaciones: DataTypes.STRING,
  });

  return Venta;
};
