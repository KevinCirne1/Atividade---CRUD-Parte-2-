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

type Fato = {
  id: string;
  titulo: string;
  conteudo: string;
  generoId: number;
};

const initialFatos: Fato[] = [
  {
    id: '1',
    titulo: 'O Riff É A Base',
    conteudo:
      'O Heavy Metal é construído sobre o riff, geralmente tocado com distorção pesada.',
    generoId: 1,
  },
  {
    id: '2',
    titulo: 'A Nona Sinfonia',
    conteudo:
      'É considerada uma das maiores composições da Música Clássica, um marco na obra de Beethoven.',
    generoId: 2,
  },
  {
    id: '3',
    titulo: 'A Improvisação',
    conteudo:
      'O Jazz é definido pela improvisação de seus solistas, que criam melodias no momento.',
    generoId: 3,
  },
];

export default function GerenciarFatosScreen() {
  const [fatosList, setFatosList] = useState<Fato[]>(initialFatos);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedFato, setSelectedFato] = useState<Fato | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    
    if (selectedFato) {
      setNewTitle(selectedFato.titulo);
      setNewContent(selectedFato.conteudo);
    } 
    else {
      setNewTitle('');
      setNewContent('');
    }
  }, [selectedFato, isModalVisible]);

  const handleOpenCreateModal = () => {
    setSelectedFato(null); 
    setIsModalVisible(true);
  };

  const handleOpenEditModal = (fato: Fato) => {
    setSelectedFato(fato); 
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedFato(null); 
  };
  const handleAddFato = () => {
    if (newTitle.trim() === '' || newContent.trim() === '') {
      Alert.alert('Erro', 'Preencha o Título e o Conteúdo do Fato.');
      return;
    }

    const maxId = fatosList.reduce((max, fato) => {
      const fatoId = parseInt(fato.id);
      return fatoId > max ? fatoId : max;
    }, 0); 

    const newId = (maxId + 1).toString();
    const newFato: Fato = {
      id: newId,
      titulo: newTitle.trim(),
      conteudo: newContent.trim(),
      generoId: 1, 
    };

    setFatosList(prevList => [newFato, ...prevList]);
    handleCloseModal(); 
    Alert.alert('Sucesso', 'Novo fato criado e adicionado à lista.');
  };

  const handleUpdateFato = () => {
    if (!selectedFato) return; 
    if (newTitle.trim() === '' || newContent.trim() === '') {
      Alert.alert('Erro', 'Preencha o Título e o Conteúdo.');
      return;
    }
    setFatosList(prevList =>
      prevList.map(fato =>
        fato.id === selectedFato.id
          ? { ...fato, titulo: newTitle.trim(), conteudo: newContent.trim() }
          : fato
      )
    );
    handleCloseModal(); 
    Alert.alert('Sucesso', 'Fato atualizado.');
  };

  const handleDeleteFato = () => {
    if (!selectedFato) return; 
    const performDelete = () => {
      setFatosList(prevList =>
        prevList.filter(fato => fato.id !== selectedFato.id)
      );
      handleCloseModal(); 
      Alert.alert('Sucesso', 'Fato excluído.');
    };

    
    if (Platform.OS === 'web') {
      const userConfirmed = window.confirm(
        `Tem certeza que deseja excluir o fato: "${selectedFato.titulo}"?`
      );
      if (userConfirmed) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Confirmar Exclusão',
        `Tem certeza que deseja excluir o fato: "${selectedFato.titulo}"?`,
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
    if (selectedFato) {
      handleUpdateFato(); 
    } else {
      handleAddFato(); 
    }
  };
  const renderItem = ({ item }: { item: Fato }) => (
    <Pressable onPress={() => handleOpenEditModal(item)}>
      <ThemedView style={styles.factItem}>
        <ThemedText type="subtitle" style={styles.factTitle}>
          {item.titulo}
        </ThemedText>
        <ThemedText style={styles.factContent}>{item.conteudo}</ThemedText>
      </ThemedView>
    </Pressable>
  );
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.headerTitle}>
        Gerenciar Fatos
      </ThemedText>

      <FlatList<Fato>
        data={fatosList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.flatListPadding}
        style={styles.flatListBase}
      />

      <View style={styles.footerButtonContainer}>
        <Pressable style={styles.addButton} onPress={handleOpenCreateModal}>
          <IconSymbol name="plus.circle.fill" size={24} color="#FFF" />
          <ThemedText style={styles.addButtonText}>Criar Novo Fato</ThemedText>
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
            {selectedFato ? 'Editar Fato' : 'Novo Fato'}
          </ThemedText>

          <TextInput
            placeholder="Título do Fato"
            value={newTitle}
            onChangeText={setNewTitle}
            style={styles.input}
            placeholderTextColor="#888"
          />
          <TextInput
            placeholder="Conteúdo Completo"
            value={newContent}
            onChangeText={setNewContent}
            multiline
            style={[styles.input, { height: 100 }]}
            placeholderTextColor="#888"
          />
          <Pressable style={styles.modalButton} onPress={handleSubmit}>
            <ThemedText style={styles.modalButtonText}>
              Salvar Alterações
            </ThemedText>
          </Pressable>
          {selectedFato && (
            <Pressable style={styles.deleteButton} onPress={handleDeleteFato}>
              <ThemedText style={styles.deleteButtonText}>
                Excluir Fato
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
  factItem: {
    backgroundColor: CARD_BACKGROUND,
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: NEON_GREEN,
  },
  factTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  factContent: {
    color: '#E0E0E0',
    marginTop: 5,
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