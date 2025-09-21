import { Text, View, Image, Pressable, ScrollView } from "react-native";
import { useState, useEffect } from 'react'

export default function Index() {

  const [items ,setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [pants, setPants] = useState(0);
  const [jackets, setJackets] = useState(0);
  const [shoes, setShoes] = useState(0);
  const [caps, setCaps] = useState(0);
  const [shorts, setShorts] = useState(0);
  const [total ,setTotal] = useState(0);

  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [visibility, setVisibility] = useState('hidden');

  const images = {
    PANTS: require('../public/pants.png'),
    JACKET: require('../public/jacket.png'),
    SHOES: require('../public/shoes.png'),
    CAP: require('../public/cap.png'),
    SHORTS: require('../public/shorts.png'),
  }

  const cart = [
    {
      title: 'PANTS',
      src: '../public/pants.png',
      price: 15,
      quantity: pants
    },
    {
      title: 'JACKET',
      src: '../public/jacket.png',
      price: 45,
      quantity: jackets
    },
    {
      title: 'SHOES',
      src: '../public/shoes.png',
      price: 60,
      quantity: shoes
    },
    {
      title: 'CAP',
      src: '../public/cap.png',
      price: 30,
      quantity: caps
    },
    {
      title: 'SHORTS',
      src: '../public/shorts.png',
      price: 10,
      quantity: shorts
    }
  ];

  const incrementPants = (price) => {
    setPants((prev) => prev + 1);
    setTotal((prev) => prev + price);
  };

  const incrementJackets = (price) => {
    setJackets((prev) => prev + 1);
    setTotal((prev) => prev + price);
  };

  const incrementShoes = (price) => {
    setShoes((prev) => prev + 1);
    setTotal((prev) => prev + price);
  };

  const incrementCaps = (price) => {
    setCaps((prev) => prev + 1);
    setTotal((prev) => prev + price);
  };

  const incrementShorts = (price) => {
    setShorts((prev) => prev + 1);
    setTotal((prev) => prev + price);
  };

  const decrementPants = (price) => {
    setPants((prev) => prev - 1);
    setTotal((prev) => prev - price);
  };

  const decrementJackets = (price) => {
    setJackets((prev) => prev - 1);
    setTotal((prev) => prev - price);
  };

  const decrementShoes = (price) => {
    setShoes((prev) => prev - 1);
    setTotal((prev) => prev - price);
  };

  const decrementCaps = (price) => {
    setCaps((prev) => prev - 1);
    setTotal((prev) => prev - price);
  };

  const decrementShorts = (price) => {
    setShorts((prev) => prev - 1);
    setTotal((prev) => prev - price);
  };

  const addItem = (price, item) => {
    if (item === 'PANTS'){
      incrementPants(price);
    } else if (item === 'JACKET') {
      incrementJackets(price);
    } else if (item === 'SHOES') {
      incrementShoes(price);
    } else if (item === 'CAP') {
      incrementCaps(price);
    } else if (item === 'SHORTS') {
      incrementShorts(price);
    }
  };

    const removeItem = (price, item) => {
    if (item === 'PANTS'){
      decrementPants(price);
    } else if (item === 'JACKET') {
      decrementJackets(price);
    } else if (item === 'SHOES') {
      decrementShoes(price);
    } else if (item === 'CAP') {
      decrementCaps(price);
    } else if (item === 'SHORTS') {
      decrementShorts(price);
    }
  };

  const resetAll = () => {
    setTotal(0);
    setPants(0);
    setJackets(0);
    setShoes(0);
    setCaps(0);
    setShorts(0);
  }

  const toggleVisibility = () => {
    if(visibility === 'hidden'){
      setVisibility('block');
    } else {
      setVisibility('hidden');
    }
  };

useEffect(() => {
  fetch('http://10.0.2.2:5000/items')
  .then((res) => res.json())
  .then((data) => {setItems(data); setLoading(false);})
  .catch((err) => {console.log(err); setLoading(false);})
}, []);

if (loading) return <Text className='text-center mt-[10px]'>Loading...</Text>



  return (
    <ScrollView>
      <View className='bg-gray-700 pl-[10px] pr-[10px] pb-[10px] pt-[10px]'>
          <Image source={require('../public/online-store 2 logo.png')} style={{ height: 50, width: 50 }}/>
      </View>
      <View className='flex-col'>
        <View className='flex-col justify-between p-5'>
          {items.map((item) => (
            <View 
            key={item.id}
            className='bg-gray-300 rounded-md min-w-[200px] min-h-[400px] flex-col 
            items-center justify-between'>
              <Text className='text-3xl'>{item.title}</Text>
              <Image source={(images[item.title])} style={{ width: 200, height: 200 }}/>
              <Text className='text-2xl'>${item.price}</Text>
              <Pressable
              onPress={() => {addItem(item.price, item.title)}}
              >
                <Image source={require('../public/add.png')} style={{ width: 150, height: 150 }}/>
              </Pressable>
            </View>
          ))}
        </View>
        <Pressable
        onPress={() => { setIsCheckedOut(false); toggleVisibility();}}
        className='bg-yellow-300 self-center pr-[45px] pl-[45px] pt-[25px] pb-[25px] rounded-md mb-[10px]'>
          <Text>Check Out</Text>
        </Pressable>
        { isCheckedOut ?
        <View className={`${visibility} absolute inset-0 bg-gray-500 pt-[20px] pb-[10px] pl-[20px] pr-[10px]
        rounded-lg mt-[10px] mr-[10px] ml-[10px]`}>
          <View className='flex-col items-center justify-center'>
            <View className='flex-row items-center'>
                <Image source={require('../public/successful.png')}  style={{ height: 50, width: 50 }}/>
                <Text className='text-white text-2xl pb-[10px]'>Purchase Successful</Text>
            </View>
            <Pressable
            onPress={() => toggleVisibility()}
            className='bg-red-800 min-w-[200px] rounded-md pt-[10px] pb-[10px]'>
              <Text className='text-white text-center'>Back</Text>
            </Pressable>
          </View>
        </View>
        :
        <View className={`${visibility} absolute inset-0 bg-gray-500 pt-[20px] pb-[10px] pl-[20px] pr-[10px]
        rounded-lg mt-[10px] mr-[10px] ml-[10px]`}>
          <Text className='text-white text-center text-3xl'>Checkout</Text>
          {cart.map((cartItem) => (
            <View key={cartItem.title} className='flex-row pt-[20px]'>
              <Image source={(images[cartItem.title])}  style={{ width: 75, height: 75 }}/>
              <Text className='ml-auto mr-auto'>{cartItem.title}</Text>
              <View className='flex-row'>
                <Pressable
                
                onPress={() => addItem(cartItem.price, cartItem.title)}>

                <Image source={require('../public/add-cart.png')}  style={{ width: 100, height: 100 }}/>
                </Pressable>
                <Text>{cartItem.quantity}</Text>
                <Pressable
                
                onPress={() => {removeItem(cartItem.price, cartItem.title)}}>

                <Image source={require('../public/subtract-cart.png')} style={{ width: 100, height: 100 }}/>
                </Pressable>
              </View>
            </View>
          ))}
          <View className='flex-row justify-between'>
            <Pressable 
            onPress={() => {setIsCheckedOut(true); resetAll();}}
            className='bg-yellow-300 pr-[20px] pl-[20px] pt-[10px] pb-[10px] rounded-md'>
              <Text className=' text-center'>Purchase</Text>
            </Pressable>
            <Text className='text-white text-3xl'>
              ${total}
            </Text>
          </View>
        </View>
        }
      </View>
      <View className='flex justify-center items-center bg-gray-700'>
          <Image source={require('../public/online-store logo.png')} style={{ height: 500, width: 500 }}/>
      </View>
    </ScrollView>
  );
}
