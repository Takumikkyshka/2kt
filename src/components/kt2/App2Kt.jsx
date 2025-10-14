import React, { useEffect, useState } from 'react'

export default function App2Kt() {

    const [data, setData] = useState([

        {id: 1, name: 'Велосипед', price: 1000, count: 1},

        {id: 2, name: 'Самокат', price: 700, count: 1},

        {id: 3, name: 'Ролики', price: 1300, count: 2},

        {id: 4, name: 'Сноуборд', price: 19000, count: 4},


    ])

    // useEffect(() =>{
    //     data.map((product) => {
    //         if(product.count > 25){
    //             setData(
    //                 [
    //                     ...data,
    //                     {id: product.id, name: product.name, price: product.price, count: 25}
    //                 ]
    //             )
    //         }
    //     })
    // },[data])


    // Чет фигня какая то
    function incrementCount(product){
        if(product.count == 25){
            alert('Максимальное количество товара - 25 штук')
        }
        else{
            const updateCount = { ...product, count: product.count + 1}
            setData(
                [
                    ...data.filter(productid => productid.id !== product.id), // мне не нравится это задание 😭
                    updateCount
                ]
            )
        }
    }

    function removeProduct(id) {
        setData(
            data.filter(product => {
                return product.id !== id
            })
        )
        return true
    }

    function decrementCount(product){
        if(product.count == 1){
            removeProduct(product.id)
        }
        else{
            const updateCount = {...product, count: product.count - 1}
            setData(
                [
                    ...data.filter(productid => productid.id != product.id),
                    updateCount
                ]
            )
        }
    }

    function FuncAddProduct(){
        const addproduct = prompt('Добавить новый товар (Название и цена через пробел)', 'Название Цена') 
        // Что это за фигня, я ее впервые вижу, но как сказано в задании так и делаю (все равно в час ночи лень делать модальное окно ручками)
        if(!addproduct){
            return;
        }
        else{
            const newProductName = addproduct.split(' ')[0]
            const newProductPrice = addproduct.split(' ')[1]

            if(newProductName && newProductPrice != undefined && newProductPrice > 0){
                setData(
                    [
                        ...data,
                        {id: Date.now(), name: newProductName, price: newProductPrice, count: 1}
                    ]
                )
            }
        }
    }


  return (
    <div className='container'>
        <div className='flex justify-center mb-5'>
            <button onClick={FuncAddProduct} className='cursor-pointer border rounded-lg px-13 py-2.5 text-xl'>Добавить новый товар</button>
        </div>

        <div className='flex justify-between flex-wrap'>
            {
                data.sort((a, b) => a.id - b.id).map(product => (
                    <div className='items-center mb-5 mt-5 pt-3 pb-3 text-center border rounded-lg w-md'>
                        <div onDoubleClick={() => removeProduct(product.id)}>
                            <p>{product.name}</p>
                            <p>{product.price} ₽</p>
                        </div>
                        <div className='flex justify-around items-center'>
                            <button onClick={() => decrementCount(product)} className='cursor-pointer text-2xl noselect'>-</button>
                            <p className='text-center text-md'>{product.count}</p>
                            <button onClick={() => incrementCount(product)} className='cursor-pointer text-2xl noselect'>+</button>
                        </div>
                    </div>
                ))
            }
        </div>

    </div>
  )
}
