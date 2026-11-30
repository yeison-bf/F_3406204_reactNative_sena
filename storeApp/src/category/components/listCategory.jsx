import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, shadow } from "../../../components/utls/theme";

export default function CardCategory({ id, name, description, deleteCategory }) {

    const deleteData = (id) => {
        deleteCategory(id);
    }

    return (
        <View style={styles.card}>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{name?.charAt(0)?.toUpperCase() || "?"}</Text>
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.title} numberOfLines={1}>{name}</Text>
                <Text style={styles.description} numberOfLines={2}>
                    {description || "Sin descripción"}
                </Text>
            </View>

            <Pressable
                onPress={() => deleteData(id)}
                hitSlop={8}
                accessibilityLabel={`Eliminar ${name}`}
                style={({ pressed }) => [
                    styles.deleteButton,
                    pressed && styles.deleteButtonPressed
                ]}
            >
                <MaterialIcons name="delete-outline" size={22} color={colors.danger} />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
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

    badge: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: colors.primarySoft,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },

    badgeText: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.primary,
    },

    textContainer: {
        flex: 1,
        marginRight: 10,
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text,
        marginBottom: 2,
    },

    description: {
        fontSize: 13,
        color: colors.textMuted,
        lineHeight: 18,
    },

    deleteButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.dangerSoft,
        justifyContent: 'center',
        alignItems: 'center',
    },

    deleteButtonPressed: {
        backgroundColor: colors.dangerPressed,
    },
});
