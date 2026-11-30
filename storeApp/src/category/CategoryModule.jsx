import axios from "axios";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEffect, useState } from "react";
import { FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CardCategory from "./components/listCategory";
import { colors, shadow } from "../../components/utls/theme";

export default function CategoryModule() {

  // Cosntante para la url base de la API
  const urlApi = process.env.EXPO_PUBLIC_API_URL;

  // Constante para el listado global de las categorias
  const [categoryList, setCategoryList] = useState([])

  // Constante para hacer visible el modal
  const [isVisible, setIsVisible] = useState(false)

  // Constantes para guardar los datos del formulario (nombre, descripcion)
  const [nameCategory, setNameCategory] = useState("")
  const [descriptionCategory, setDescriptionCategory] = useState("")
  const [imageCategory, setImageCategory] = useState("")



  function abrirocerra() {
    setIsVisible(!isVisible)
  }

  // Función para listar
  async function fectData() {
    try {
      const category = await axios.get(`${urlApi}categories`)
      console.log(category)
      setCategoryList(category.data.data)
    } catch (error) {
      console.error(error)
    }
  }


  // Funcion para eliminar
  const deleteCategory = async (id) => {
    try {
      const category = await axios.delete(`${urlApi}categories/${id}`)
      console.log(category.data)
      if (category.data?.success) {
        fectData()
      }
    } catch (error) {
      console.error(error)
    }
  }


  // Función para guardar datos
  const saveDataCategory = async () => {

    try {
      const category = await axios.post(`${urlApi}categories`, { name:nameCategory, description:descriptionCategory, image:imageCategory })
      console.log(category)
      if (category.data?.success) {
        fectData()
        setIsVisible(false)

        setNameCategory("")
        setDescriptionCategory("")
        setImageCategory("")
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fectData()
  }, [])

  return (

    <SafeAreaView style={styles.content} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Categorías</Text>
        <Text style={styles.subtitle}>
          {categoryList.length} {categoryList.length === 1 ? "categoría registrada" : "categorías registradas"}
        </Text>
      </View>

      <FlatList
        data={categoryList}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <MaterialIcons name="category" size={48} color={colors.textSubtle} />
            <Text style={styles.emptyText}>Aún no hay categorías</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <CardCategory
            id={item._id}
            name={item.name}
            description={item.description}
            deleteCategory={deleteCategory}
          />
        )}
      />

      {/* Boton para abrir el modal */}
      <Pressable
        style={({ pressed }) => [styles.btnOpenModal, pressed && styles.pressed]}
        onPress={() => setIsVisible(!isVisible)}
        accessibilityLabel="Nueva categoría"
      >
        <MaterialIcons name="add" size={30} color="white" />
      </Pressable>


      {/* Sección del modal */}
      <Modal
        visible={isVisible}
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.headerModal}>
            <Text style={styles.headerModalTitle}>Nueva categoría</Text>

            <Pressable
              onPress={() => setIsVisible(!isVisible)}
              hitSlop={10}
              style={styles.btnClose}
              accessibilityLabel="Cerrar"
            >
              <MaterialIcons name="close" size={22} color={colors.text} />
            </Pressable>
          </View>

          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            <ScrollView contentContainerStyle={styles.BodyModal} keyboardShouldPersistTaps="handled">

              {/* FORMULARIO */}

              <Text style={styles.labels}>Nombre categoría</Text>
              <TextInput
                style={styles.inputs}
                value={nameCategory}
                onChangeText={setNameCategory}
                placeholder="Ej: Tecnología"
                placeholderTextColor={colors.textSubtle}
              />


              <Text style={styles.labels}>Descripción</Text>
              <TextInput
                style={[styles.inputs, styles.textArea]}
                value={descriptionCategory}
                onChangeText={setDescriptionCategory}
                placeholder="Describe brevemente la categoría"
                placeholderTextColor={colors.textSubtle}
                multiline
              />

              <Text style={styles.labels}>Url Imagen categoría</Text>
              <TextInput
                style={styles.inputs}
                value={imageCategory}
                onChangeText={setImageCategory}
                placeholder="https://..."
                placeholderTextColor={colors.textSubtle}
                autoCapitalize="none"
                keyboardType="url"
              />
            </ScrollView>

            {/* Boton de guardar los datos */}
            <View style={styles.footerModal}>
              <Pressable
                onPress={saveDataCategory}
                style={({ pressed }) => [styles.btnSaveData, pressed && styles.pressed]}
              >
                <Text style={styles.textBtnSave}>Guardar categoría</Text>
              </Pressable>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}



const styles = StyleSheet.create({
  flex: {
    flex: 1
  },

  content: {
    flex: 1,
    backgroundColor: colors.background
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text
  },

  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 2
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 100,
    flexGrow: 1
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 10
  },

  emptyText: {
    fontSize: 15,
    color: colors.textMuted
  },

  // Boton para abrir el modal
  btnOpenModal: {
    width: 58,
    height: 58,
    backgroundColor: colors.primary,
    position: 'absolute',
    right: 20,
    bottom: 24,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadow,
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    elevation: 6
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }]
  },

  modalContainer: {
    flex: 1,
    backgroundColor: colors.surface
  },

  headerModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },

  headerModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text
  },

  btnClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BodyModal: {
    padding: 20
  },

  labels: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 18,
    marginBottom: 8
  },

  inputs: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 14,
    fontSize: 15,
    color: colors.text
  },

  textArea: {
    height: 96,
    paddingTop: 12,
    textAlignVertical: 'top'
  },

  footerModal: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border
  },

  btnSaveData: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },

  textBtnSave: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700'
  }
})
