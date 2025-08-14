import React, { useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { PRIMARY_COLOR, SECONDARY_COLOR } from '../../commons/constants';
import { TitleComponent } from '../../components/TitleComponent';
import { BodyComponent } from '../../components/BodyComponent';
import { CardProduct } from './components/CardProduct';
import { Icon } from 'react-native-vector-icons/MaterialIcons';
import { ModalCart } from '../../components/ModalCart';

export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    pathImage: string;
}

//interface para los objetos del arreglo del carrtio de compras
interface Cart{
    id: number,
    name: string,
    price: number;
    quantity: number;
    total: number;
}

export const HomeScreen = () => {

    //arreglo con la lista de productos
    const products: Product[] = [
        { id: 1, name: 'Funda de arroz', price: 3.30, stock: 5, pathImage: 'https://www.pronacafoodservice.com/wp-content/uploads/2018/06/8275-arroz-blanco-vitaminas.jpg' },
        { id: 2, name: 'Funda de azucar', price: 2.70, stock: 10, pathImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKihefTluhIihdMlrB9e1fzZ_CEkAo_3AVoQ&s' },
        { id: 3, name: 'Funda de papas', price: 2.00, stock: 3, pathImage: 'https://images.rappi.com.ec/products/1107527-1609187749932.png?e=webp&q=80&d=130x130' },
        { id: 4, name: 'Funda de fideos', price: 1.40, stock: 8, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/77563_G.jpg' },
        { id: 5, name: 'Funda de sal', price: 0.50, stock: 4, pathImage: 'https://mercadomi.com.ec/wp-content/uploads/2024/11/7861057500188sal1k-e1732116617253.png' },
        { id: 6, name: 'Funda de arroz', price: 3.30, stock: 5, pathImage: 'https://www.pronacafoodservice.com/wp-content/uploads/2018/06/8275-arroz-blanco-vitaminas.jpg' },
        { id: 7, name: 'Funda de azucar', price: 2.70, stock: 10, pathImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKihefTluhIihdMlrB9e1fzZ_CEkAo_3AVoQ&s' },
        { id: 8, name: 'Funda de papas', price: 2.00, stock: 3, pathImage: 'https://images.rappi.com.ec/products/1107527-1609187749932.png?e=webp&q=80&d=130x130' },
        { id: 9, name: 'Funda de fideos', price: 1.40, stock: 8, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/77563_G.jpg' },
        { id: 10, name: 'Funda de sal', price: 0.50, stock: 4, pathImage: 'https://mercadomi.com.ec/wp-content/uploads/2024/11/7861057500188sal1k-e1732116617253.png' },
    ];

    //hook useState para manejar la lista de productos
    const [productsList, setProductsList] = useState<Product[]>(products); //arreglo lista de productos

    //hook useState para gestionar los productos del carrito
    const [cart, setCart] = useState<Cart[]>([]);

    //hook useState para manejar el estado del modal
    const [showModal, setShowModal] = useState<boolean>(false);

    //Función para actualizar el stock de los productos
    const updateStock = (id: number, quantity: number) => {
        const updatedProducts = productsList.map(product => (product.id == id)
            ? { ...product, stock: product.stock - quantity }
            : product);
            //actualizar el arreglo de productos
            setProductsList(updatedProducts);
            //llamar funcion para anñadir al carrito
            addProduct(id, quantity);

    }

    //funcion agregar los productos al arreglo del carrito
    const addProduct = (id: number, quantity: number): void =>{
        const product = productsList.find(product => product.id == id);

        //Validar que el producto si exista ¿
        if(!product){ //producto - undefined
            return;
        }

        //Crear objeto del producto para el carrito de compras
        const newProductCart: Cart = {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            total: product.price * quantity
        }

        //Añadir en el arreglo  del carrito
        setCart([...cart, newProductCart]);
        //console.log(cart);

    }

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <View>
                <TitleComponent title='Productos' />
                <View style={styles.containerHeader}>
                    <Text>{cart.length}</Text>
                    <Icon name='shopping-cart'
                    size={27}
                    color={SECONDARY_COLOR}
                    onPress={() => setShowModal}></Icon>
                </View>
            </View>
            <BodyComponent>
                <FlatList
                    data={products}
                    renderItem={({ item }) => <CardProduct item={item} updateStock={updateStock}/>}
                    keyExtractor={item => item.id.toString()}
                />
            </BodyComponent>
            <ModalCart></ModalCart>
        </View>
    )
}

const styles = StyleSheet.create({
    containerHeader:{
        flexDirection: 'row',
        alignItems: 'center'
    },
    containerIcon:{
        flex:1,
        alignItems: 'flex-end',
        paddingHorizontal: 30
    },
    textIconCart:{
        backgroundColor: SECONDARY_COLOR,
        paddingHorizontal: 5,
        borderRadius: 25,
        fontWeight: 'bold',
        fontSize: 12
    }
})