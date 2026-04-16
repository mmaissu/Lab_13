import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export default function ProfileScreen({ route, navigation }: ProfileScreenProps) {
    const { userId } = route.params;

    const profileData = {
        id: userId,
        name: 'John Doe',
        username: 'johndoe',
        bio: 'Just a regular guy who loves coding and coffee.',
        posts: 120,
        followers: 1500,
        following: 300,
        joined: 'January 2020',
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>
                            {profileData.name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                    <Text style={styles.name}>{profileData.name}</Text>
                    <Text style={styles.username}>@{profileData.username}</Text>
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{profileData.posts}</Text>
                        <Text style={styles.statLabel}>Posts</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{profileData.followers}</Text>
                        <Text style={styles.statLabel}>Followers</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{profileData.following}</Text>
                        <Text style={styles.statLabel}>Following</Text>
                    </View>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.bioLabel}>Bio</Text>
                    <Text style={styles.bio}>{profileData.bio}</Text>

                    <Text style={styles.infoLabel}>Joined</Text>
                    <Text style={styles.infoValue}>{profileData.joined}</Text>

                    <Text style={styles.infoLabel}>User ID</Text>
                    <Text style={styles.infoValue}>{profileData.id}</Text>
                </View>

                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => navigation.navigate('Settings')}
                    >
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#6200EE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    avatarText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    username: {
        fontSize: 18,
        color: '#666',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#6200EE',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#ccc',
    },
    infoSection: {
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        padding: 20,
        marginBottom: 30,
    },
    bioLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    bio: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
    },
    infoLabel: {
        fontSize: 14,
        color: '#333',
        fontWeight: '600',
        marginTop: 15,
        marginBottom: 5,
    },
    infoValue: {
        fontSize: 16,
        color: '#666',
    },
    actionsContainer: {
        marginBottom: 20,
    },
    editButton: {
        backgroundColor: '#6200EE',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});