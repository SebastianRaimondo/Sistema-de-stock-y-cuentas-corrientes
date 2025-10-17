import Venta from "../models/Venta.js";
import VentaDetalle from "../models/VentaDetalle.js";
import Producto from "../models/Producto.js";

export const crearVenta = async (req, res) => {
  const { detalles } = req.body; // [{ productoId, cantidad }, ...]
  try {
    let total = 0;

    const venta = await Venta.create({ total: 0 });

    for (const d of detalles) {
      const producto = await Producto.findByPk(d.productoId);
      if (!producto) continue;

      const subtotal = producto.precio * d.cantidad;
      total += subtotal;

      await VentaDetalle.create({
        ventaId: venta.id,
        productoId: producto.id,
        cantidad: d.cantidad,
        precio_unitario: producto.precio,
      });

      // Actualizar stock
      producto.stock -= d.cantidad;
      await producto.save();
    }

    venta.total = total;
    await venta.save();

    res.status(201).json({ venta, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear la venta" });
  }
};

export const listarVentas = async (req, res) => {
  const ventas = await Venta.findAll({
    include: {
      model: VentaDetalle,
      include: [Producto],
    },
  });
  res.json(ventas);
};
