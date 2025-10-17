import {Producto} from "../config/associations/index.js";


export const getProductos = async (req, res) => {
  const productos = await Producto.findAll();
  res.json(productos);
};

export const getProducto = async (req, res) => {
  const producto = await Producto.findByPk(req.params.id);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(producto);
};

 export const createProducto = async (req, res) => {
  try{          
  const producto = await Producto.create(req.body);
  res.status(201).json(producto);
  }catch(err){  res.status(500).json({ error: err.message });
}
}; 
 



export const updateProducto = async (req, res) => {
  const producto = await Producto.findByPk(req.params.id);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  await producto.update(req.body);
  res.json(producto);
};

export const deleteProducto = async (req, res) => {
  const producto = await Producto.findByPk(req.params.id);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  await producto.destroy();
  res.json({ mensaje: "Producto eliminado" });
};
