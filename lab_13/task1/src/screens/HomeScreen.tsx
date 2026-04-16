import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';

type HomeScreenProp = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({navigation}: HomeScreenProps) {
    const userName = 'John Doe';
    const unreadNotifications = 5;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeText}>Welcome back, </Text>
                    <Text style={styles.userName}>{userName}!</Text>
                </View>
                <View style={styles.statsSection}>
                    <TouchableOpacity
                        style={styles.statCard}
                        onPress={() => navigation.navigate('Profile',{ userId: '123' })}
                    >
                        <Text style={styles.statValue}>1.2K</Text>
                        <Text style={styles.statLabel}>Followers</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.statCard}
                        onPress={() => navigation.navigate('Profile',{ userId: '123' })}
                    >
                        <Text style={styles.statValue}>890</Text>
                        <Text style={styles.statLabel}>Following</Text>
                    </TouchableOpacity>
                    </View>

                    <View style={styles.actionsSection}>
                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={() => navigation.navigate('Profile',{ userId: 123 })}
                        >
                            <Text style={styles.primaryButtonText}>View Profile</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.secondaryButton}
                            onPress={() => navigation.navigate('Settings')}
                        >
                            <Text style={styles.secondaryButtonText}>Settings</Text>
                        </TouchableOpacity>
                        </View>
                        {unreadNotifications > 0 && (
                            <View style={styles.notificationBadge}>
                                <Text style={styles.notificationText}>
                                    You have {unreadNotifications} new notifications
                                </Text>
                            </View>
                        )}
                    </View>
                    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    welcomeSection: {
        marginBottom: 30,
    },
    welcomeText: {
        fontSize: 24,
        color: '#333',
    },
    userName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#6200EE',
        marginTop: 5,
    },
    statsSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginHorizontal: 5,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    statValue: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#6200EE',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    actionsSection: {
        gap: 15,
    },
    primaryButton: {
        backgroundColor: '#6200EE',
        borderRadius: 10,
        padding : 15,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#6200EE',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#6200EE',
        fontSize: 16,
        fontWeight: '600',
    },
    notificationBadge: {
        backgroundColor: '#ff5252',
        borderRadius: 10,
        padding: 10,
        marginTop: 20,
        borderLeftWidth: 5,
        borderLeftColor: '#ff1744',
    },
    notificationText: {
        color: '#fff',
        fontSize: 14,
    },
});