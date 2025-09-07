// App.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const tiposPagamento = {
  '1': { nome: 'À vista em dinheiro ou cheque', desconto: 0.10 }, // 10%
  '2': { nome: 'À vista no cartão de crédito', desconto: 0.05 }, // 5%
  '3': { nome: 'Em 2 vezes', desconto: 0 },
  '4': { nome: 'Em 3 vezes ou mais', juros: 0.10 } // 10% de juros
};

export default function App() {
  const [valorProduto, setValorProduto] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [codigoPagamento, setCodigoPagamento] = useState('1');
  const [resultado, setResultado] = useState(null);

  const calcularVenda = () => {
    const valor = parseFloat(valorProduto.replace(',', '.'));
    const quant = parseInt(quantidade, 10);

    if (isNaN(valor) || isNaN(quant) || valor <= 0 || quant <= 0) {
      Alert.alert('Erro', 'Por favor, insira valores válidos para preço e quantidade.');
      return;
    }

    const valorTotal = valor * quant;
    const pagamento = tiposPagamento[codigoPagamento];
    let valorFinal = valorTotal;
    let valorDesconto = 0;
    let textoExtra = '';

    if (pagamento.desconto > 0) {
      valorDesconto = valorTotal * pagamento.desconto;
      valorFinal = valorTotal - valorDesconto;
    } else if (pagamento.juros > 0) {
      const valorJuros = valorTotal * pagamento.juros;
      valorFinal = valorTotal + valorJuros;
      textoExtra = `(acréscimo de R$ ${valorJuros.toFixed(2)})`;
    }

    setResultado({
      valorTotal: valorTotal.toFixed(2),
      valorDesconto: valorDesconto.toFixed(2),
      valorFinal: valorFinal.toFixed(2),
      tipoPagamento: pagamento.nome,
      textoExtra: textoExtra
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Calculadora de Venda</Text>

        <TextInput style={styles.input} placeholder="Valor do produto (R$)" keyboardType="numeric" value={valorProduto} onChangeText={setValorProduto} />
        <TextInput style={styles.input} placeholder="Quantidade" keyboardType="number-pad" value={quantidade} onChangeText={setQuantidade} />

        <Text style={styles.label}>Forma de Pagamento:</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={codigoPagamento} onValueChange={(itemValue) => setCodigoPagamento(itemValue)}>
            <Picker.Item label="1 - À vista (dinheiro/cheque)" value="1" />
            <Picker.Item label="2 - À vista (cartão de crédito)" value="2" />
            <Picker.Item label="3 - Em 2 vezes" value="3" />
            <Picker.Item label="4 - Em 3x ou mais" value="4" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={calcularVenda}>
          <Text style={styles.buttonText}>Calcular Valor Final</Text>
        </TouchableOpacity>

        {resultado && (
          <View style={styles.resultadoContainer}>
            <Text style={styles.resumoTitle}>Resumo da Venda</Text>
            <Text style={styles.resumoItem}>Valor da Compra: R$ {resultado.valorTotal}</Text>
            <Text style={styles.resumoItem}>Tipo de Pagamento: {resultado.tipoPagamento}</Text>
            <Text style={styles.resumoItem}>Valor do Desconto: R$ {resultado.valorDesconto}</Text>
            <Text style={styles.valorFinal}>Valor Final: R$ {resultado.valorFinal} <Text style={styles.textoExtra}>{resultado.textoExtra}</Text></Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f4' },
  content: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 20 },
  input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15, fontSize: 16, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  label: { fontSize: 16, color: '#555', marginBottom: 5, marginTop: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 20, backgroundColor: '#fff' },
  button: { backgroundColor: '#007bff', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultadoContainer: { marginTop: 20, padding: 20, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#007bff' },
  resumoTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10, textAlign: 'center' },
  resumoItem: { fontSize: 16, color: '#555', marginBottom: 5 },
  valorFinal: { fontSize: 20, fontWeight: 'bold', color: '#28a745', marginTop: 10 },
  textoExtra: { fontSize: 14, color: '#dc3545', fontWeight: 'normal' },
});
