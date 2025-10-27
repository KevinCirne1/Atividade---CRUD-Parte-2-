import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

type Genero = {
  id: string;
  nome: string;
};

const initialGeneros: Genero[] = [
  { id: '1', nome: 'Heavy Metal' },
  { id: '2', nome: 'Música Clássica' },
  { id: '3', nome: 'Jazz' },
];

export default function GerenciarGenerosScreen() {
  const [generosList, setGenerosList] = useState<Genero[]>(initialGeneros);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedGenero, setSelectedGenero] = useState<Genero | null>(null);
  const [newGeneroName, setNewGeneroName] = useState('');


  useEffect(() => {
    if (selectedGenero) {
      setNewGeneroName(selectedGenero.nome);
    } else {
      setNewGeneroName('');
    }
  }, [selectedGenero, isModalVisible]);

  const handleOpenCreateModal = () => {
    setSelectedGenero(null);
    setIsModalVisible(true);
  };

  const handleOpenEditModal = (genero: Genero) => {
    setSelectedGenero(genero);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedGenero(null); 
  };

  const handleAddGenero = () => {
    if (newGeneroName.trim() === '') {
      Alert.alert('Erro', 'O nome do gênero não pode estar vazio.');
      return;
    }
    const maxId = generosList.reduce((max, genero) => {
      const generoId = parseInt(genero.id);
      return generoId > max ? generoId : max;
    }, 0); 

    const newId = (maxId + 1).toString();
    const newGenero: Genero = {
      id: newId,
      nome: newGeneroName.trim(),
    };

    setGenerosList(prevList => [newGenero, ...prevList]);
    handleCloseModal(); 
    Alert.alert('Sucesso', 'Novo gênero adicionado à lista.');
  };

  const handleUpdateGenero = () => {
    if (!selectedGenero) return;
    if (newGeneroName.trim() === '') {
      Alert.alert('Erro', 'O nome do gênero não pode estar vazio.');
      return;
    }
    setGenerosList(prevList =>
      prevList.map(genero =>
        genero.id === selectedGenero.id
          ? { ...genero, nome: newGeneroName.trim() }
          : genero
      )
    );
    handleCloseModal(); 
    Alert.alert('Sucesso', 'Gênero atualizado.');
  };

  const handleDeleteGenero = () => {
    if (!selectedGenero) return;
    const performDelete = () => {
      setGenerosList(prevList =>
        prevList.filter(genero => genero.id !== selectedGenero.id)
      );
      handleCloseModal();
      Alert.alert('Sucesso', 'Gênero excluído.');
    };

    if (Platform.OS === 'web') {
      const userConfirmed = window.confirm(
        `Tem certeza que deseja excluir o gênero: "${selectedGenero.nome}"?`
      );
      if (userConfirmed) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Confirmar Exclusão',
        `Tem certeza que deseja excluir o gênero: "${selectedGenero.nome}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: performDelete,
          },
        ]
      );
    }
  };
  const handleSubmit = () => {
    if (selectedGenero) {
      handleUpdateGenero();
    } else {
      handleAddGenero();
    }
  };
  const renderItem = ({ item }: { item: Genero }) => (
    <Pressable onPress={() => handleOpenEditModal(item)}>
      <ThemedView style={styles.generoItem}>
        <ThemedText type="subtitle" style={styles.generoNome}>
          {item.nome}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.headerTitle}>
        Gerenciar Gêneros
      </ThemedText>

      <FlatList<Genero>
        data={generosList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.flatListPadding}
        style={styles.flatListBase}
      />

      <View style={styles.footerButtonContainer}>
        <Pressable style={styles.addButton} onPress={handleOpenCreateModal}>
          <IconSymbol name="plus.circle.fill" size={24} color="#FFF" />
          <ThemedText style={styles.addButtonText}>
            Criar Novo Gênero
          </ThemedText>
        </Pressable>
      </View>
      <Modal
        animationType="slide"
        transparent={false}
        visible={isModalVisible}
        
        onRequestClose={handleCloseModal}
      >
        <ThemedView style={styles.modalContent}>
          <ThemedText type="title" style={styles.modalHeaderTitle}>
            {selectedGenero ? 'Editar Gênero' : 'Novo Gênero'}
          </ThemedText>

          <TextInput
            placeholder="Nome do Gênero"
            value={newGeneroName}
            onChangeText={setNewGeneroName}
            style={styles.input}
            placeholderTextColor="#888"
          />
          <Pressable style={styles.modalButton} onPress={handleSubmit}>
            <ThemedText style={styles.modalButtonText}>
              Salvar Alterações
            </ThemedText>
          </Pressable>
          {selectedGenero && (
            <Pressable style={styles.deleteButton} onPress={handleDeleteGenero}>
              <ThemedText style={styles.deleteButtonText}>
                Excluir Gênero
              </ThemedText>
            </Pressable>
          )}
          <Pressable style={styles.cancelButton} onPress={handleCloseModal}>
            <ThemedText style={styles.cancelButtonText}>Cancelar</ThemedText>
          </Pressable>
        </ThemedView>
      </Modal>
    </ThemedView>
  );
}

const NEON_GREEN = '#00FF7F';
const CARD_BACKGROUND = '#333333';
const MAIN_BACKGROUND = '#1C1C1E';
const ACCENT_RED = '#CC0000';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAIN_BACKGROUND,
  },
  flatListBase: {
    paddingHorizontal: 20,
  },
  flatListPadding: {
    paddingTop: 10,
    paddingBottom: 80,
  },
  headerTitle: {
    textAlign: 'center',
    marginBottom: 5,
    color: NEON_GREEN,
    paddingTop: 20,
  },
  footerButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(28, 28, 30, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NEON_GREEN,
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
  },
  addButtonText: {
    color: '#000',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 18,
  },
  generoItem: {
    backgroundColor: CARD_BACKGROUND,
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: NEON_GREEN,
  },
  generoNome: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  modalContent: {
    flex: 1,
    padding: 30,
    paddingTop: 80,
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
  },
  modalHeaderTitle: {
    color: NEON_GREEN,
    marginBottom: 20, 
  },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    borderColor: NEON_GREEN,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#444444',
    color: '#EFEFEF',
  },
  modalButton: {
    backgroundColor: NEON_GREEN,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  modalButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: ACCENT_RED,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    marginTop: 15,
  },
  cancelButtonText: {
    color: '#EFEFEF',
  },
});