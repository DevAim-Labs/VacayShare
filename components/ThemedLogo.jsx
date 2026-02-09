import { Image, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'
import DL from '../assets/images/EF.png'
import LL from '../assets/icon.png'



const ThemedLogo = (...props) => {
    const colorScheme = useColorScheme()

    const logo = colorScheme === 'dark' ? DL : LL


  return (
    <Image source={logo} {...props}/>
    
  )
}

export default ThemedLogo