import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [films, setFilms] = useState(undefined);
  const [error, setError] = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://www.fabiooliveira.cloud/api_aula/filmes/', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'a8ea3f9c1e47b2d89f0d41b7f3c2d0c6'
          }
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        console.log(json);
        setFilms(json);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (error) {
    return <Text>{error}</Text>;
  } else if (films) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Filmes da Marvel</Text>
        <View style={styles.filmGrid}>
          {films.map((film) => {
            return (
              <View key={film.codFilme} style={styles.filmContainer}>
                <Image source={{ uri: film.linkPoster }} style={styles.image} />
                <Text style={styles.title}>{film.titulo}</Text>
                <Text style={styles.details}>Franquia: {film.franquia}</Text>
                <Text style={styles.details}>Ano: {film.anoLancamento}</Text>
                <Text style={styles.boxOffice}>Bilheteira: R$ {film.valorArrecadacao.toFixed(2)}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    );
  } else if (loading) {
    return <Text>Loading...</Text>;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a11e1e',
    padding: 10,
  },
  scrollContent: {
    alignItems: 'center', 
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#a11e1e',
    textAlign: 'center',
    paddingVertical: 10,
    marginBottom: 20,
    width: '100%',
  },
  filmGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly', 
    width: '100%',
  },
  filmContainer: {
    width: '45%',
    marginBottom: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    alignItems: 'flex-start',
  },
  image: {
    width: '100%',
    height: 200, 
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a11e1e',
    marginBottom: 5,
  },
  details: {
    fontSize: 14,
    color: '#333',
  },
  boxOffice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a11e1e',
    marginTop: 5,
  }
});
