export default (sequelize, DataTypes) => {
  const Cliente = sequelize.define('Cliente', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cuit: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    tipo_cliente: {
      type: DataTypes.ENUM('minorista', 'mayorista', 'fiado', 'normal'),
      allowNull: false,
      defaultValue: 'normal',
    },
    porcentaje_recargo: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    limite_fiado: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    saldo_actual: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  });

  return Cliente;
};
