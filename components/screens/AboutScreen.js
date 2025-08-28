import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import AnuragImages from '../../assets/images/AnuragGupta3.png';

export default function AboutScreen({ navigation }) {
  const [expanded, setExpanded] = useState({
    whatIDo: false,
    values: false,
    vision: false,
  });
  const profileScale = useRef(new Animated.Value(1)).current;
  const profileDropAnim = useRef(new Animated.Value(-100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const animatedHeights = {
    whatIDo: useRef(new Animated.Value(0)).current,
    values: useRef(new Animated.Value(0)).current,
    vision: useRef(new Animated.Value(0)).current,
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(profileDropAnim, {
        toValue: 0,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, profileDropAnim]);

  const toggleSection = (section, maxHeight) => {
    const isExpanded = expanded[section];
    setExpanded(prev => ({ ...prev, [section]: !isExpanded }));

    Animated.timing(animatedHeights[section], {
      toValue: isExpanded ? 0 : maxHeight,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  const handleProfilePress = () => {
    Animated.sequence([
      Animated.timing(profileScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(profileScale, {
        toValue: 1.05,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(profileScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileBorder}>
        <TouchableOpacity onPress={handleProfilePress}>
          <Animated.Image
            source={AnuragImages}
            style={[
              styles.image,
              {
                transform: [
                  { scale: profileScale },
                  { translateY: profileDropAnim },
                ],
              },
            ]}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>About Me</Text>
      {/* <View style={styles.infoCard}> */}
      <Text style={styles.text}>
        Hi 👋 I'm Anurag Gupta, a Full Stack Developer and Technology Architect
        from Mumbai. I specialize in scalable systems, dashboards, subscription
        platforms, and modern apps with MERN, Next.js, and AWS.
      </Text>
      {/* </View> */}

      {/* Profile Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoName}>Anurag Gupta</Text>
        <Text style={styles.infoDegree}>Bachelors of Computer Science</Text>
        <Text style={styles.infoExp}>Experience: 3 Year Full Time</Text>
        <Text style={styles.infoContact}>📞 +91 91672 43580</Text>
        <Text style={styles.infoContact}>✉️ anuraggupta8309@gmail.com</Text>
        <Text style={styles.infoAddress}>
          🏠 Jogeshwari (w), Mumbai-400102, Maharashtra, India
        </Text>
      </View>

      <TouchableOpacity
        style={styles.card}
        onPress={() => toggleSection('whatIDo', 140)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>💡 What I Do</Text>
          <Text style={styles.expandIcon}>{expanded.whatIDo ? '▼' : '▶'}</Text>
        </View>
        <Animated.View
          style={[styles.cardContent, { height: animatedHeights.whatIDo }]}
        >
          <Text style={styles.cardText}>
            • Build web & mobile apps using Next.js, React, React Native{'\n'}•
            Develop scalable backends with Node.js, Express.js, MongoDB{'\n'}•
            Deploy on AWS, VPS, Docker & CI/CD pipelines{'\n'}• Optimize UI/UX
            for seamless user performance
          </Text>
        </Animated.View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => toggleSection('values', 120)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>⚡ Core Values</Text>
          <Text style={styles.expandIcon}>{expanded.values ? '▼' : '▶'}</Text>
        </View>
        <Animated.View
          style={[styles.cardContent, { height: animatedHeights.values }]}
        >
          <Text style={styles.cardText}>
            • Innovation – Smarter ways to solve problems{'\n'}• Scalability –
            Systems that grow with demand{'\n'}• Reliability – Secure,
            high-performing apps{'\n'}• Teamwork – Mentorship & collaboration
          </Text>
        </Animated.View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => toggleSection('vision', 80)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>🎯 Vision</Text>
          <Text style={styles.expandIcon}>{expanded.vision ? '▼' : '▶'}</Text>
        </View>
        <Animated.View
          style={[styles.cardContent, { height: animatedHeights.vision }]}
        >
          <Text style={styles.cardText}>
            To create impactful digital solutions that empower businesses,
            enhance user experiences, and scale globally with modern tech.
          </Text>
        </Animated.View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>⬅ Back to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('MyProjects')}
      >
        <Text style={styles.buttonText}>Go to My Projects</Text>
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
    marginBottom: 12,
    color: '#1f2937',
  },
  text: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
    color: '#374151',
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  expandIcon: {
    fontSize: 16,
    color: '#6b7280',
  },
  cardContent: {
    overflow: 'hidden',
    marginTop: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  profileBorder: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 4,
    borderColor: 'transparent',
    borderTopColor: '#3b82f6',
    borderRightColor: '#8b5cf6',
    borderBottomColor: '#06b6d4',
    borderLeftColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    marginBottom: 16,
  },
  infoName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  infoDegree: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  infoExp: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  infoContact: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  infoAddress: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
  },
});
