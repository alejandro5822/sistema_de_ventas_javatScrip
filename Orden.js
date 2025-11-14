import { Producto } from './Producto.js'

class Orden {
    static contadorOrdenes = 0 
    constructor(){
        this.idOrden = ++Orden.contadorOrdenes
        this.productos = []
        this.contadorProductosAgregados = 0
    }

    static get MAX_PRODUCTOS(){
        return 5
    }

    agregarProducto(producto){
        if (this.productos.length < Orden.MAX_PRODUCTOS){
            this.productos.push(producto)
            this.contadorProductosAgregados++
        }else{
            console.log('No se pueden agregar más productos a la orden')
        }
    }
    calcularTotal(){
        let totalCancelar = 0
        for (let producto of this.productos){
            totalCancelar += producto.precio
        }
        return totalCancelar
    }

    mostrarOrden(){
        let productosOrden = ''
        for (let producto of this.productos){
            productosOrden += '\n{' + producto.toString() + '} '
        }
        console.log(`Orden N°: ${this.idOrden}, Total a pagar: $${this.calcularTotal()}, Productos: ${productosOrden}`)
    }
}

let producto1 = new Producto('Pantalon', 75)
let producto2 = new Producto('Camisa', 25)

console.log(producto1.toString())
console.log(producto2.toString())

let orden1 = new Orden()
orden1.agregarProducto(producto1)
orden1.agregarProducto(producto2)
orden1.mostrarOrden()