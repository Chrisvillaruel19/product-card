
  import ProductCard from './component/ProductCard';

  function App()  {
        const products = [
          {
            id: 1,
            image: 'smartwatch.webp',
            ngalan: 'watch',
            price: "150",
            discription: "Track your fitness and notifications.",
          },
          {
            id: 2,
            image: 'headphone.jpg',
            ngalan: 'headphone',
            price: "150",
            discription: "Over-ear noise-cancelling headphones.",
          },
          {
            id: 3,
            image: 'cellphone.avif',
            ngalan: 'cellphone',
            price: '15,000',
            discription: "These 5G  smartphones are designed to cater to a variety of user needs, offering solid 5G performance, impressive displays, and reliable battery life, each with its unique appeal and strengths.",
          },
          {
            id: 4,
            image: 'usbhub.webp',
            ngalan: 'usbhub',
            price: "150",
            discription: "4-port USB 3.0 hub.",
          },
          {
            id: 5,
            image: 'mouse.webp',
            ngalan: 'mouse',
            price: "200",
            discription: "High precision RGB gaming mouse",
          },
          {
            id: 6,
            image: 'keyboard.jpg',
            ngalan: 'keyboard',
            price: "300",
            discription: "Blue switch mechanical keyboard.",
          },
        ];
        return(
          <div className="product-list"> 
          < ProductCard products={products}/>
          </div>
        );
  }
  export default App;
