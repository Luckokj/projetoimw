import { View, StyleSheet, Image, Text, source} from 'react-native';

const Logo = ({
 titulo,
 subtitulo,
}) => {

return(

<View style={estilos.container}>       
    <Image style={estilos.logo} source={require('./assets/logo/logo.png')} />
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.subtitulo}>{subtitulo}</Text>
</View>
);};

const estilos = StyleSheet.create({
container: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#E1EDF3',
  marginBottom: 45
},
titulo: {
  color: '#4487a3',
  justifyContent: 'center',
  fontWeight: '700',
  fontSize: 30,
  marginBottom: 0,
},
subtitulo: {
  color: '#4487a3',
  marginTop: 5,
  marginBottom: 170,
  fontWeight: '600',
  fontSize: 20,
},
});

export default Logo;