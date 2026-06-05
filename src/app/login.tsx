import {
  View,
  Text,
  TextInput,
  Image,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import estilos from '../styles/styles';
import Logo from '../components/Logo';
import Botao from '../components/Botao';

export default function Login() {
  return (
    <SafeAreaView style={estilos.container}>
      <Logo
       titulo='CONNECT'
       subtitulo='IMW OUTEIRO SANTO'
      />
      <View style={estilos.inputContainer}>
        <Image
          style={estilos.iconeEmail}
          source={require('../../assets/logo/email.png')}
        />
        <TextInput
          style={estilos.input}
          placeholder="Digite seu email"
          placeholderTextColor="#FFFFFF"
        />
      </View>
      <View style={estilos.inputContainer}>
        <Image
          style={estilos.icone}
          source={require('../../assets/logo/cadeado.png')}
        />
        <TextInput
          style={estilos.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#FFFFFF"
        />
      </View>
      <TouchableOpacity>
        <Text style={estilos.texto}>Esqueceu a senha?</Text>
      </TouchableOpacity>
      <Botao titulo="Entrar" />
      <View style={estilos.textoContainer}>
        <Text style={{color:'#334155'}}>Não tem uma conta?</Text>
        <TouchableOpacity>
          <Text style={{ color:'#1C6885' }}> Crie agora!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
