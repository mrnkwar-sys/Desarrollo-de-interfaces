import MaterialTopTabs from 'expo-router/js-top-tabs';

export default function ProfileLayout() {
    return (
        <MaterialTopTabs
            screenOptions={{
                tabBarActiveTintColor: 'purple',
                tabBarIndicatorStyle: { backgroundColor: 'purple', height: 3 },
                tabBarLabelStyle: { fontWeight: 'bold' },
            }}
        >
            <MaterialTopTabs.Screen
                name="index"
                options={{ title: 'Posts' }}
            />
            <MaterialTopTabs.Screen
                name="gallery"
                options={{ title: 'Galería' }}
            />
        </MaterialTopTabs>
    );
}