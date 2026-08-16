import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const saludarUsuario = (nombre: string) => {
  return `Hola, ${nombre}! Bienvenido a la aplicación.`;
};


const nombreUsuario = 'Eduardo';
const edad = 17;

const tareas = [
  { id: 1, nombre: 'Estudiar React Native' },
  { id: 2, nombre: 'Realizar ejercicios de programación' },
  { id: 3, nombre: 'Practicar JavaScript' },
  { id: 4, nombre: 'Entregar la tarea' },
];

export default function App() {
  return (
    <View style={styles.container}>

      <StatusBar style="dark" />

      <Text style={styles.titulo}>
        EjerciciosFundamentos
      </Text>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
        </Text>

        <Text style={styles.texto}>
        </Text>

        <Text style={styles.texto}>
          {saludarUsuario(nombreUsuario)}
        </Text>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
        </Text>

        <Text style={styles.texto}>
          Edad: {edad} años
        </Text>

        <Text style={styles.texto}>
          {edad >= 18 ? 'Mayor de edad' : 'Menor de edad'}
        </Text>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
        </Text>

        <Text style={styles.texto}>
        </Text>

        {tareas.map((tarea) => (
          <Text key={tarea.id} style={styles.tarea}>
            • {tarea.nombre}
          </Text>
        ))}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  seccion: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  texto: {
    fontSize: 16,
    marginBottom: 8,
  },

  tarea: {
    fontSize: 16,
    marginBottom: 8,
  },
});