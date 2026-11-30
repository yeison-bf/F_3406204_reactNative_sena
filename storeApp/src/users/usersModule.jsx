import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect, useState } from 'react';
import { FlatList, Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconListUser } from '../../components/utls/icons';
import { colors, shadow } from '../../components/utls/theme';


export default function UserModule() {

  // constante para ser visiible o no el modal
  const [visible, setVisible] = useState(false)

  // Arreglo de objetos : Listado de clientes
  const [listClients, setListClients] = useState([]);

  // Constantes para almacenar datos
  const [document, setdocument] = useState("")
  const [name, setName] = useState("")
  const [lastName, setlastName] = useState("")
  const [location, setlocation] = useState("")
  const [email, setemail] = useState("")


  // Función para guardar los datos.
  const saveDataClients = async () => {

    let newClientsInfo = [
      ...listClients,
      {
        id: document,
        document: document,
        name: name,
        lastName: lastName,
        location: location,
        email: email,
        status: true
      }
    ]

    await AsyncStorage.setItem("@infoClients", JSON.stringify(newClientsInfo))

    setListClients(newClientsInfo)

    // LLamado  a la función de limpieza de campos
    clearData()

  }


  // Función para limpiar los campos del formulario
  const clearData = () => {
    setVisible(false)
    setdocument("")
    setName("")
    setlastName("")
    setlocation("")
    setemail("")
  }

  // Función para obtener los datoa
  const getClientesData = async () => {
    // let data = await AsyncStorage.getItem("@infoClients") || []
    let data = await axios.get('https://rickandmortyapi.com/api/character/')
    console.log(data.data.results)
    // setListClients(JSON.parse(data))
  }


  useEffect(() => {
    getClientesData()
  }, [])

  // Fila de información dentro del card (icono + texto)
  const InfoRow = ({ icon, value }) => (
    <View style={styles.infoRow}>
      <MaterialIcons name={icon} size={15} color={colors.textSubtle} />
      <Text style={styles.infoText} numberOfLines={1}>{value || '—'}</Text>
    </View>
  )

  // Campo del formulario (label + input)
  const FormField = ({ label, ...inputProps }) => (
    <View style={styles.formControl}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.inputText}
        placeholderTextColor={colors.textSubtle}
        {...inputProps}
      />
    </View>
  )

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <IconListUser color={colors.primary} size={22} />
        </View>
        <View>
          <Text style={styles.headerText}>Clientes</Text>
          <Text style={styles.headerSubtitle}>
            {listClients.length} {listClients.length === 1 ? 'cliente registrado' : 'clientes registrados'}
          </Text>
        </View>
      </View>


      <FlatList
        data={listClients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.bodyLisClients}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <MaterialIcons name="people-outline" size={48} color={colors.textSubtle} />
            <Text style={styles.emptyText}>No hay clientes registrados</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              style={styles.avatar}
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/6326/6326055.png' }}
            />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.name} {item.lastName}
              </Text>
              <InfoRow icon="badge" value={item.document} />
              <InfoRow icon="place" value={item.location} />
              <InfoRow icon="mail-outline" value={item.email} />
            </View>
          </View>
        )}
      />

      <Pressable
        style={({ pressed }) => [styles.btnFloatingNew, pressed && styles.pressed]}
        onPress={() => setVisible(true)}
        accessibilityLabel="Nuevo cliente"
      >
        <MaterialIcons name="person-add-alt" size={26} color="white" />
      </Pressable>

      <Modal
        visible={visible}
        animationType='slide'
        onRequestClose={() => setVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.headerModal}>
            <Text style={styles.headerModalTitle}>Registrar cliente</Text>
            <Pressable
              onPress={() => setVisible(false)}
              hitSlop={10}
              style={styles.btnClose}
              accessibilityLabel="Cerrar"
            >
              <MaterialIcons name="close" size={22} color={colors.text} />
            </Pressable>
          </View>

          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <ScrollView contentContainerStyle={styles.formModal} keyboardShouldPersistTaps="handled">
              {FormField({ label: 'Documento de identidad', placeholder: 'Documento', onChangeText: setdocument, value: document, keyboardType: 'number-pad' })}
              {FormField({ label: 'Nombres', placeholder: 'Nombre completo', onChangeText: setName, value: name })}
              {FormField({ label: 'Apellidos', placeholder: 'Apellidos', onChangeText: setlastName, value: lastName })}
              {FormField({ label: 'Dirección', placeholder: 'Dirección', onChangeText: setlocation, value: location })}
              {FormField({ label: 'Email', placeholder: 'correo@ejemplo.com', onChangeText: setemail, value: email, keyboardType: 'email-address', autoCapitalize: 'none' })}
            </ScrollView>

            <View style={styles.footerModal}>
              <Pressable
                style={({ pressed }) => [styles.botonSaveData, pressed && styles.pressed]}
                onPress={saveDataClients}
              >
                <Text style={styles.textBtnSave}>Guardar cliente</Text>
              </Pressable>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: colors.textMuted,
    fontSize: 14,
  },
  bodyLisClients: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 100,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    color: colors.textMuted,
  },
  btnFloatingNew: {
    position: 'absolute',
    width: 58,
    height: 58,
    backgroundColor: colors.primary,
    bottom: 24,
    right: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    ...shadow,
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    elevation: 6,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  // Estilos del listado de clientes
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 14,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 14,
    backgroundColor: colors.primarySoft,
  },
  cardBody: {
    flex: 1,
    gap: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textMuted,
  },

  // Diseño del modal
  modalContainer: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  headerModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerModalTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  btnClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formModal: {
    padding: 20,
  },
  formControl: {
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  inputText: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 15,
    color: colors.text,
  },
  footerModal: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  botonSaveData: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBtnSave: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
