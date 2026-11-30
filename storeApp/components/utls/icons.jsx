import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

// Each icon accepts color/size so the tab bar can tint the active tab.
export function IconRowLetf({ color = 'black', size = 24 }) {
    return <MaterialIcons name="arrow-back" size={size} color={color} />
}

export function IconNewUsers({ color = 'black', size = 24 }) {
    return <MaterialIcons name="people" size={size} color={color} />
}

export function IconListUser({ color = 'black', size = 24 }) {
    return <MaterialIcons name="people" size={size} color={color} />
}

export function IconCountries({ color = 'black', size = 24 }) {
    return <FontAwesome6 name="house-flag" size={size - 2} color={color} />
}

export function IconProducts({ color = 'black', size = 24 }) {
    return <AntDesign name="product" size={size} color={color} />
}

export function IconCategory({ color = 'black', size = 24 }) {
    return <MaterialIcons name="category" size={size} color={color} />
}

export function IconHome({ color = 'black', size = 24 }) {
    return <AntDesign name="home" size={size} color={color} />
}
