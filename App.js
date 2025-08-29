import { useState } from "react";
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");

  function interagir() {
    if (nome.trim() === "") {
      setMensagem("Por favor, digite seu nome");
    } else {
      setMensagem(`Olá, ${nome}!`);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Teste de Interação</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
        />

        <TouchableOpacity style={styles.botao} onPress={interagir}>
          <Text style={styles.textoBotao}>Enviar</Text>
        </TouchableOpacity>

        {mensagem !== "" && <Text style={styles.mensagem}>{mensagem}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f6ff", // fundo pastel
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 30,
    width: "90%",
    maxWidth: 400,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#4a4a4a",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    width: "100%",
    marginBottom: 15,
    backgroundColor: "#fafafa",
  },
  botao: {
    backgroundColor: "#6c63ff", // roxo suave
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 10,
  },
  textoBotao: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  mensagem: {
    marginTop: 20,
    fontSize: 18,
    color: "#333",
  },
});
