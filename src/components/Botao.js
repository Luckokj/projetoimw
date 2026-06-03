import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const Botao = ({
  titulo,
}) => {

return(
<TouchableOpacity style={estilo.botao}>
<Text style={estilo.textoBotao}>{ titulo }</Text>
</TouchableOpacity>
);};


const estilo = StyleSheet.create({
 
 botao:{
  backgroundColor: '#3AA4BA',
  justifyContent: 'center',
  alignItems: 'center',
  height: 45,
  width: 345,
  borderRadius: 12,
  marginBottom: 40,
  marginTop: 50,
  elevation: 8,
 }, 
 
 textoBotao:{
   color: '#FFFFFF',
   fontSize: 17,
   fontWeight: 'bold'
 },
 
});

export default Botao;
