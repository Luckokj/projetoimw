import {StyleSheet} from 'react-native';

const estilos = StyleSheet.create({

  viewContainer:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

container: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#E1EDF3',
  marginBottom: 45
},

logo: {
  height: 250,
  width: 250,
  marginTop: 70,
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

texto: {
  color: '#1C6885',
  marginLeft: 150,
  fontSize: 13,
  fontWeight: '600',
},

textoContainer: {
  justifyContent: 'center',
  flexDirection: 'row',
  marginBottom: 30
},

inputContainer: {
  backgroundColor: '#5588A380',
  alignItems: 'center',
  flexDirection: 'row',
  margin: 30,
  marginTop: 3,
  marginBottom: 3,
  height: 48,
  width: 345,
  borderRadius: 12,
},

input: {
  backgroundColor: 'transparent',
  flex:1,
  width: 345,
  height: 48,
  borderRadius: 12,
  fontSize: 16
},

icone: {
  height: 35,
  width: 30,
  marginLeft: 9,
},

iconeEmail: {
  height: 20,
  width: 20,
  marginRight: 10,
  marginLeft: 12,
},

});

export default estilos;