import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Easing,
  Linking,
} from 'react-native';

const { width } = Dimensions.get('window');

const projects = [
  {
    title: '📰 NewzCover – Real-time News Platform',
    short: 'Latest breaking news, U.S. updates, global stories.',
    details:
      'Built with Next.js + MERN stack, delivering real-time news updates with live content integration and a seamless UI/UX.',
    tech: 'Next.js, MERN, Real-time APIs',
    link: 'https://www.newzcover.com/',
  },
  {
    title: '💻 The Flique – Tech Reviews & Guides',
    short: 'Expert reviews, buying guides, and latest news.',
    details:
      'Developed for AU & NG markets using Next.js, TypeScript, MERN, Docker, and VPS deployment with a scalable backend.',
    tech: 'Next.js, TypeScript, MERN, Docker',
    link: 'https://www.theflique.com/',
  },
  {
    title: '🔋 Varcas Batteries – Battery Tech Website',
    short: 'Corporate product showcase for advanced battery tech.',
    details:
      'Product-focused platform with Next.js + MERN, optimized SEO, and detailed product pages for battery technology solutions.',
    tech: 'Next.js, MERN, SEO Optimization',
    link: 'https://www.varcasbatteries.com/',
  },
  {
    title: '🛠 24×7 Service Centers – Home Appliance Repair',
    short: 'Repair services platform for home appliances in India.',
    details:
      'Next.js frontend with Express.js backend, integrated with Firebase authentication and MongoDB Atlas for data management.',
    tech: 'Next.js, Express.js, Firebase, MongoDB Atlas',
    link: 'https://www.24x7servicescenters.com/',
  },
];

export default function ProjectsScreen({ navigation }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const animatedHeights = useRef(
    projects.map(() => new Animated.Value(0)),
  ).current;

  const toggleExpand = index => {
    const isExpanded = expandedIndex === index;
    setExpandedIndex(isExpanded ? null : index);

    Animated.timing(animatedHeights[index], {
      toValue: isExpanded ? 0 : 150,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  const handleOpenLink = url => {
    Linking.openURL(url).catch(err =>
      console.error('Error opening link: ', err),
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📂 Projects</Text>

      {projects.map((proj, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => toggleExpand(index)}
          activeOpacity={0.9}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{proj.title}</Text>
            <Text style={styles.expandIcon}>
              {expandedIndex === index ? '▼' : '▶'}
            </Text>
          </View>
          <Text style={styles.short}>{proj.short}</Text>

          <Animated.View
            style={[styles.expandable, { height: animatedHeights[index] }]}
          >
            <Text style={styles.details}>{proj.details}</Text>
            <Text style={styles.tech}>Tech: {proj.tech}</Text>
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => handleOpenLink(proj.link)}
            >
              <Text style={styles.linkText}>🌐 Visit Project</Text>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.backText}>⬅ Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 16,
    color: '#1f2937',
  },
  card: {
    width: '100%',
    height:'auto',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    paddingRight: 10,
  },
  expandIcon: {
    fontSize: 16,
    color: '#6b7280',
  },
  short: {
    fontSize: 14,
    color: '#374151',
    marginTop: 6,
  },
  expandable: {
    overflow: 'hidden',
    marginTop: 8,
  },
  details: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 6,
  },
  tech: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: 8,
  },
  linkButton: {
    backgroundColor: '#2563eb',
    padding: 10,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  linkText: {
    color: '#fff',
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
