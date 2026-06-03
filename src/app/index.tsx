import { View,Text} from "react-native";
import Logo from "../components/Logo";
import styles from "../styles/styles";

export default function index() {
   return (

    <View  style={styles.viewContainer}> 

      <View>   
       <Logo
        titulo='CONNECT'
        subtitulo='IMW OUTEIRO SANTO'/>
      </View>
      
      <View>
       <Text>Igreja Metodista Wesleyana conectando vidas!</Text>
      </View>
             
    </View>
   )};
