import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Simulate IDs

const PhotoContext = createContext();

export const usePhoto = () => useContext(PhotoContext);

export const PhotoProvider = ({ children }) => {
    // --- STATE ---
    // Users: [{ id, name, email, password }]
    const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('pixshare_users')) || []);

    // Current User (Session)
    const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem('pixshare_session')) || null);

    // Folders: [{ id, ownerId, name, createdAt }]
    const [folders, setFolders] = useState(() => JSON.parse(localStorage.getItem('pixshare_folders')) || []);

    // Images: [{ id, folderId, url, name, uploadedAt }]
    const [images, setImages] = useState(() => JSON.parse(localStorage.getItem('pixshare_images')) || []);

    // --- PERSISTENCE ---
    useEffect(() => localStorage.setItem('pixshare_users', JSON.stringify(users)), [users]);
    useEffect(() => localStorage.setItem('pixshare_session', JSON.stringify(currentUser)), [currentUser]);
    useEffect(() => localStorage.setItem('pixshare_folders', JSON.stringify(folders)), [folders]);
    useEffect(() => localStorage.setItem('pixshare_images', JSON.stringify(images)), [images]);

    // --- AUTH ACTIONS ---
    const login = (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            setCurrentUser(user);
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const signup = (name, email, password) => {
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already in use' };
        }
        const newUser = { id: uuidv4(), name, email, password };
        setUsers(prev => [...prev, newUser]);
        setCurrentUser(newUser); // Auto login
        return { success: true };
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const updateUserProfile = (userId, data) => {
        const updatedUsers = users.map(u => u.id === userId ? { ...u, ...data } : u);
        setUsers(updatedUsers);
        if (currentUser && currentUser.id === userId) {
            setCurrentUser({ ...currentUser, ...data });
        }
        return { success: true };
    };

    // --- FOLDER ACTIONS ---
    const createFolder = (name) => {
        if (!currentUser) return;
        const newFolder = { id: uuidv4(), ownerId: currentUser.id, name, createdAt: new Date().toISOString() };
        setFolders(prev => [newFolder, ...prev]);
        return newFolder;
    };

    const getMyFolders = () => {
        if (!currentUser) return [];
        return folders.filter(f => f.ownerId === currentUser.id);
    };

    const getFolderById = (id) => folders.find(f => f.id === id);

    // --- IMAGE ACTIONS ---
    const uploadImage = (folderId, fileUrl, fileName) => {
        const folderImages = images.filter(i => i.folderId === folderId);
        if (folderImages.length >= 900) {
            return { success: false, message: 'Folder limit reached (900 images max).' };
        }

        // Simulate ID from UUID or just random
        const newImage = {
            id: uuidv4(),
            folderId,
            url: fileUrl,
            name: fileName,
            uploadedAt: new Date().toISOString()
        };
        setImages(prev => [newImage, ...prev]);
        return { success: true, image: newImage };
    };

    const getFolderImages = (folderId) => images.filter(i => i.folderId === folderId);

    const deleteImage = (imageId) => {
        setImages(images.filter(i => i.id !== imageId));
    };

    return (
        <PhotoContext.Provider value={{
            currentUser, login, signup, logout, updateUserProfile,
            createFolder, getMyFolders, getFolderById,
            uploadImage, getFolderImages, deleteImage
        }}>
            {children}
        </PhotoContext.Provider>
    );
};
