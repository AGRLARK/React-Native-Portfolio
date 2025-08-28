'use client';

import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Easing,
} from 'react-native';
import AnuragImages from '../../assets/images/AnuragGupta3.png';


export default function HomeScreen({ navigation }) {
  const [skillsExpanded, setSkillsExpanded] = useState(false);
  const [experienceExpanded, setExperienceExpanded] = useState(false);

  const profileScale = useRef(new Animated.Value(1)).current;
  const profileDropAnim = useRef(new Animated.Value(-100)).current; 
  const skillsHeight = useRef(new Animated.Value(0)).current;
  const experienceHeight = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const skillProgress = {
    reactNative: useRef(new Animated.Value(0)).current,
    cloud: useRef(new Animated.Value(0)).current,
    architecture: useRef(new Animated.Value(0)).current,
    devops: useRef(new Animated.Value(0)).current,
  };

  const projectsCount = useRef(new Animated.Value(0)).current;
  const yearsExp = useRef(new Animated.Value(0)).current;
  const teamsLed = useRef(new Animated.Value(0)).current;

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

    Animated.parallel([
      Animated.timing(projectsCount, {
        toValue: 50,
        duration: 2000,
        useNativeDriver: false,
      }),
      Animated.timing(yearsExp, {
        toValue: 3,
        duration: 2000,
        useNativeDriver: false,
      }),
      Animated.timing(teamsLed, {
        toValue: 4,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, profileDropAnim, projectsCount, yearsExp, teamsLed]);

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

  const toggleSkills = () => {
    const toValue = skillsExpanded ? 0 : 200;
    setSkillsExpanded(!skillsExpanded);

    Animated.timing(skillsHeight, {
      toValue,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    if (!skillsExpanded) {
      Object.values(skillProgress).forEach((progress, index) => {
        Animated.timing(progress, {
          toValue: [90, 85, 88, 82][index], // Different skill levels
          duration: 1000,
          delay: index * 200,
          useNativeDriver: false,
        }).start();
      });
    }
  };

  const toggleExperience = () => {
    const toValue = experienceExpanded ? 0 : 400; // <-- Increased height
    setExperienceExpanded(!experienceExpanded);

    Animated.timing(experienceHeight, {
      toValue,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  const handleButtonPress = screen => {
    const buttonScale = new Animated.Value(1);

    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      navigation.navigate(screen);
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animated.View
        style={[
          styles.profileContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.profileBorder}>
          <TouchableOpacity onPress={handleProfilePress}>
            <Animated.Image
              source={AnuragImages}
              style={[
                styles.image,
                {
                  transform: [
                    { scale: profileScale },
                    { translateY: profileDropAnim }, // NEW: drop animation
                  ],
                },
              ]}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>Anurag Gupta</Text>
        <Text style={styles.title}>
          🚀 Full Stack Developer | Technology Architect
        </Text>
        <Text style={styles.subtitle}>
          Innovative and results-oriented Full Stack Developer specializing in
          MERN, Next.js, React Native, and cloud-native applications.
          Experienced in building scalable systems, dashboards, subscription
          platforms, and modern web apps.
        </Text>
      </Animated.View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Animated.Text style={styles.statNumber}>
            {projectsCount}
          </Animated.Text>
          <Text style={styles.statLabel}>Projects</Text>
        </View>
        <View style={styles.statItem}>
          <Animated.Text style={styles.statNumber}>{yearsExp}</Animated.Text>
          <Text style={styles.statLabel}>Years Exp</Text>
        </View>
        <View style={styles.statItem}>
          <Animated.Text style={styles.statNumber}>{teamsLed}</Animated.Text>
          <Text style={styles.statLabel}>Teams Led</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.section} onPress={toggleSkills}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>⚡ Key Skills</Text>
          <Text style={styles.expandIcon}>{skillsExpanded ? '▼' : '▶'}</Text>
        </View>

        <Animated.View
          style={[styles.expandableContent, { height: skillsHeight }]}
        >
          {[
            'Next.js, React.js, React Native, Redux, TypeScript',
            'Node.js, Express.js, MongoDB, PHP',
            'AWS (EC2, S3, Lambda, SES, SQS, CloudWatch, IAM, Route 53)',
            'Docker, VPS Deployment, Firebase, Cloudinary',
          ].map((skill, index) => (
            <View key={index} style={styles.skillItem}>
              <Text style={styles.skillText}>{skill}</Text>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: Object.values(skillProgress)[index].interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%'],
                      }),
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </Animated.View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.section} onPress={toggleExperience}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🚀 Experience</Text>
          <Text style={styles.expandIcon}>
            {experienceExpanded ? '▼' : '▶'}
          </Text>
        </View>

        <Animated.View
          style={[styles.expandableContent, { height: experienceHeight }]}
        >
          <Text style={styles.sectionContent}>
            • Technology Architect @ Workverse (02/2025 – Present) – Simulation
            Game platform, backend in Express.js + MongoDB, Next.js dashboard,
            AWS infra{'\n\n'}
            • Full Stack Developer @ MCANSEY IT Services
            (08/2024 – 01/2025) – Multinational projects with MERN, AWS, VPS
            deployment{'\n\n'}
            • Full Stack Developer @ InTouch Digital Institute
            (05/2024 – 07/2024) – Websites with React, Node, MongoDB, PHP
            {'\n\n'}
            • Full Stack Developer @ AH Satija & Co (07/2023 – 05/2024)
            – Restaurant app using React, Redux, TypeScript{'\n\n'}
            • Frontend
            Developer @ APML (03/2023 – 06/2023) – React dashboards for
            logistics, MongoDB integration
          </Text>
        </Animated.View>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Motto</Text>
        <Text style={styles.sectionContent}>
          "Turning ideas into scalable, reliable, and impactful solutions."
        </Text>
      </View>

      <TouchableOpacity
        style={styles.animatedButton}
        onPress={() => handleButtonPress('About')}
      >
        <Text style={styles.buttonText}>Go to About Us</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.animatedButton}
        onPress={() => handleButtonPress('MyProjects')}
      >
        <Text style={styles.buttonText}>Go to My Projects</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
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
    height: 200,
    width: 200,
    borderRadius: 100,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
    color: '#1f2937',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    color: '#3b82f6',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'justify',
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3b82f6',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  section: {
    marginBottom: 16,
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  expandIcon: {
    fontSize: 16,
    color: '#6b7280',
  },
  expandableContent: {
    overflow: 'hidden',
    marginTop: 8,
  },
  skillItem: {
    marginBottom: 12,
  },
  skillText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 3,
  },
  sectionContent: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginTop: 8,
  },
  animatedButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
