import { useCallback, useState, createContext } from 'react';
import { db, storage } from './firebase';
import { collection, doc, getDoc, getDocs, deleteDoc } from 'firebase/firestore';

export const ImageListContext = createContext();

export default function ImageList({ children }) {
    const [photos, setPhotos] = useState(null);
    const deletePhoto = useCallback(async (photoId) => {
        try {
            const photoRef = doc(db, `images/${photoId}`);
            await deleteDoc(photoRef);

            setPhotos((prev) => prev.filter((photos) => photos.id !== photoId));
        } catch (error) {
            console.error('Error deleting photo');
        }
    }, []);

    const fetchPhotos = useCallback(async (photoId) => {
        try {
            const photoRef = collection(db, `images/${photoId}`);
            const querySnapshot = await getDocs(photoRef);
            const docs = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setPhotos(docs);
        } catch (error) {
            console.error('Error fetching photos');
        }
    }, []);

    const value = {
        photos,
        deletePhoto,
        fetchPhotos,
    };

    return (
        <ImageListContext.Provider value={value}>
            {children}
        </ImageListContext.Provider>
    )
}