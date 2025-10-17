export default (sequelize, DataTypes) => {
  const MovimientoStock = sequelize.define('MovimientoStock', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tipo: {
      type: DataTypes.ENUM('entrada', 'salida'),
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    motivo: DataTypes.STRING,
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });

  return MovimientoStock;
};
