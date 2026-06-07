import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Search,
  ScanLine,
  Heart,
  Brain,
  Eye,
  Dna,
  Atom,
  Globe,
  Zap,
  Flame,
  Droplets,
  Hexagon,
  CircleDot,
  Sun,
} from 'lucide-react-native';
import { colors } from '../../src/tokens/colors';
import { fontSize, fontWeight } from '../../src/tokens/typography';
import { spacing, borderRadius } from '../../src/tokens/spacing';
import { fetchConcepts, searchConcepts } from '../../services/api';
import { ConceptSummary, ConceptSearchResult } from '../../src/types/api';
import { useEffect } from 'react';

/** Map concept IDs to icons for visual display */
function getConceptIcon(id: string, size: number, color: string) {
  const props = { size, color, strokeWidth: 1.5 };
  const map: Record<string, React.ReactNode> = {
    'human-heart': <Heart {...props} />,
    'human-brain': <Brain {...props} />,
    'human-eye': <Eye {...props} />,
    'dna': <Dna {...props} />,
    'plant-cell': <Hexagon {...props} />,
    'animal-cell': <CircleDot {...props} />,
    'atom': <Atom {...props} />,
    'electric-motor': <Zap {...props} />,
    'solar-system': <Sun {...props} />,
    'earth': <Globe {...props} />,
    'volcano': <Flame {...props} />,
    'water-molecule': <Droplets {...props} />,
    'benzene': <Hexagon {...props} />,
    'carbon-atom': <Atom {...props} />,
  };
  return map[id] || <Atom {...props} />;
}

/** Group concepts by category */
function groupByCategory(concepts: ConceptSummary[]) {
  const groups: Record<string, ConceptSummary[]> = {};
  for (const c of concepts) {
    if (!groups[c.category]) groups[c.category] = [];
    groups[c.category].push(c);
  }
  return groups;
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ConceptSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [concepts, setConcepts] = useState<ConceptSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadConcepts() {
      try {
        const list = await fetchConcepts();
        setConcepts(list);
      } catch (err) {
        console.error('Failed to load concepts', err);
      } finally {
        setLoading(false);
      }
    }
    loadConcepts();
  }, []);

  const grouped = groupByCategory(concepts);

  async function handleSearch(query: string) {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    try {
      const results = await searchConcepts(query);
      setSearchResults(results);
    } catch (err) {
      setSearchResults([]);
    }
  }

  function handleConceptPress(conceptId: string) {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
    router.push({ pathname: '/result', params: { concept_id: conceptId } });
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Lumio</Text>
          <Text style={styles.tagline}>Learn Beyond Text</Text>
        </View>
        <TouchableOpacity
          style={styles.scanShortcut}
          onPress={() => router.push('/(tabs)/scan')}
        >
          <ScanLine size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={18} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search concepts... (e.g. Heart, DNA)"
          placeholderTextColor={colors.textDisabled}
          value={searchQuery}
          onChangeText={handleSearch}
          autoCorrect={false}
          testID="home-search"
        />
      </View>

      {/* Search Results Overlay */}
      {isSearching && searchResults.length > 0 && (
        <View style={styles.searchResults}>
          {searchResults.map((r) => (
            <TouchableOpacity
              key={r.concept_id}
              style={styles.searchResultItem}
              onPress={() => handleConceptPress(r.concept_id)}
            >
              {getConceptIcon(r.concept_id, 18, colors.accent)}
              <View style={styles.searchResultText}>
                <Text style={styles.searchResultName}>{r.concept_name}</Text>
                <Text style={styles.searchResultCategory}>{r.category}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Concept Grid grouped by category */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(grouped).map(([category, concepts]) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            <View style={styles.conceptGrid}>
              {concepts.map((concept) => (
                <TouchableOpacity
                  key={concept.concept_id}
                  style={styles.conceptCard}
                  activeOpacity={0.7}
                  onPress={() => handleConceptPress(concept.concept_id)}
                >
                  <View style={styles.conceptIcon}>
                    {getConceptIcon(concept.concept_id, 24, colors.accent)}
                  </View>
                  <Text style={styles.conceptName} numberOfLines={2}>
                    {concept.concept_name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  brand: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.accent,
  },
  tagline: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  scanShortcut: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
  },
  searchResults: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchResultText: {
    flex: 1,
  },
  searchResultName: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  searchResultCategory: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
  },
  categorySection: {
    marginBottom: spacing.lg,
  },
  categoryTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  conceptGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  conceptCard: {
    width: '30%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  conceptIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  conceptName: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});