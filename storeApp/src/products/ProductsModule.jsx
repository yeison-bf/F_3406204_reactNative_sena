import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Image, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from '@react-native-picker/picker'; // 👈 Importamos el Picker

export default function ProductsModule() {

  // Url base de la API
  const urlApi = process.env.EXPO_PUBLIC_API_URL;

  // Listados
  const [productList, setProductList] = useState([])
  const [categoryList, setCategoryList] = useState([])
  const [countryList, setCountryList] = useState([])

  // Visibilidad del modal
  const [isVisible, setIsVisible] = useState(false)

  // Datos del formulario
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [image, setImage] = useState("")
  const [available, setAvailable] = useState(true)
  const [category, setCategory] = useState(null) // guarda el objeto { _id, name }
  const [country, setCountry] = useState(null)   // guarda el objeto { _id, name }

  // Función para listar productos
  async function fetchProducts() {
    try {
      const response = await axios.get(`${urlApi}products`)
      setProductList(response.data.data)
    } catch (error) {
      console.error(error)
    }
  }


  // Función para listar Paises
  async function fetchCounties() {
    try {
      const response = await axios.get(`${urlApi}countries`)
      setCountryList(response.data.data)

    } catch (error) {
      console.error(error)
    }
  }

    // Función para listar Categorias
  async function fetchCategories() {
    try {
      const response = await axios.get(`${urlApi}categories`)
      setCategoryList(response.data.data)

    } catch (error) {
      console.error(error)
    }
  }





  useEffect(() => {
    fetchProducts()
    fetchCounties()
    fetchCategories()
  }, [])

  return (
    <SafeAreaView style={styles.content} edges={["top"]}>
      <Text style={styles.title}>Productos</Text>

      {/* LISTADO DE PRODUCTOS */}
      <FlatList
        data={productList}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Aún no hay productos</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              style={styles.cardImage}
              source={{ uri: item.image || 'https://cdn-icons-png.flaticon.com/512/1170/1170576.png' }}
            />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.cardPrice}>$ {item.price}</Text>
              <Text style={item.available ? styles.available : styles.notAvailable}>
                {item.available ? "Disponible" : "Agotado"}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Boton para abrir el modal */}
      <Pressable style={styles.btnOpenModal} onPress={() => setIsVisible(true)}>
        <Text style={styles.textBtnOpenModal}>+</Text>
      </Pressable>

      {/* MODAL CON EL FORMULARIO */}
      <Modal
        visible={isVisible}
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <View style={styles.headerModal}>
          <Text style={styles.headerModalTitle}>Nuevo producto</Text>
          <Pressable onPress={() => setIsVisible(false)}>
            <Text style={styles.headerModalTitle}>X</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.bodyModal}>


          <Text
            style={styles.labels}>Nombre del Producto</Text>
          <TextInput
            style={styles.inputs}
            placeholder="Nombre del Producto"
          />

          <Text
            style={styles.labels}>Descripción del Producto</Text>
          <TextInput
            style={styles.inputs}
            placeholder="Descripción del Producto"
          />


          <Text
            style={styles.labels}>Precio del Producto</Text>
          <TextInput
            style={styles.inputs}
            placeholder="Precio del Producto"
          />

          <Text
            style={styles.labels}>Imagen del Producto (url)</Text>
          <TextInput
            style={styles.inputs}
            placeholder="Url de la imagen del Producto"
          />


          <Text style={[styles.label, { marginTop: 10 }]}>Pais</Text>
          <Picker style={styles.inputs}
            onValueChange={(element) => {
              const value = countryList.find((item) => item._id == element)
              console.log(value)
              setCountry(value)
            }}
          >
            <Picker.Item label="Seleccione..." value={null} />
            {countryList.map((element) => (
              <Picker.Item key={element._id} label={element.name} value={element._id} />
            ))}

          </Picker>


          <Text style={[styles.label, { marginTop: 10 }]}>Categorias</Text>
          <Picker style={styles.inputs}
            onValueChange={(element) => {
              const value = categoryList.find((item) => item._id == element)
              console.log(value)
              setCountry(value)
            }}
          >
            <Picker.Item label="Seleccione..." value={null} />
            {categoryList.map((element) => (
              <Picker.Item key={element._id} label={element.name} value={element._id} />
            ))}

          </Picker>


















        </ScrollView>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: '#f5f7fb'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 20,
    paddingVertical: 16
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40
  },

  // Card del producto
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 12,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#dbeafe'
  },
  cardBody: {
    flex: 1
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827'
  },
  cardDescription: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 6
  },
  available: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '600'
  },
  notAvailable: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '600'
  },

  // Boton flotante
  btnOpenModal: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6
  },
  textBtnOpenModal: {
    fontSize: 32,
    color: 'white'
  },

  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: 'white'
  },
  headerModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb'
  },
  headerModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827'
  },
  bodyModal: {
    padding: 20
  },
  labels: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
    marginBottom: 6
  },
  inputs: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f5f7fb',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 14,
    justifyContent: 'center'
  },

  // Estilos para el Picker (Para que se vea como los inputs)
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f5f7fb',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    overflow: 'hidden', // Necesario para respetar los bordes redondeados
    marginBottom: 10,
  },
  picker: {
    height: 48,
    width: '100%',
    color: '#374151',
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10
  },

  // Boton guardar
  btnSaveData: {
    backgroundColor: '#2563eb',
    margin: 20,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  textBtnSave: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
})