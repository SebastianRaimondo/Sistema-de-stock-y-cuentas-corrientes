export default (sequelize, DataTypes) => {
  const MovimientoCuenta = sequelize.define('MovimientoCuenta', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tipo: {
      type: DataTypes.ENUM('cargo', 'pago', 'ajuste'),
      allowNull: false,
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });

  return MovimientoCuenta;
};
