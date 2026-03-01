export interface Video {
  conceptId: string;
  unitId: string;
  title: string;
  youtubeId: string;
  channel: string;
  durationMinutes: number;
  description: string;
}

export const videos: Video[] = [
  // Unit 1: Kinematics
  { conceptId: 'position-displacement', unitId: 'kinematics', title: 'Introduction to Displacement', youtubeId: 'uTQ4_AOae1g', channel: 'Flipping Physics', durationMinutes: 7, description: 'Clear explanation of the difference between distance and displacement with examples' },
  { conceptId: 'velocity-speed', unitId: 'kinematics', title: 'Introduction to Velocity and Speed', youtubeId: 'oRKxmXwLvUU', channel: 'Flipping Physics', durationMinutes: 8, description: 'Understanding the vector nature of velocity vs scalar speed' },
  { conceptId: 'acceleration', unitId: 'kinematics', title: 'Acceleration', youtubeId: 'FOkQszg1-j8', channel: 'Flipping Physics', durationMinutes: 9, description: 'What acceleration really means — speeding up, slowing down, and changing direction' },
  { conceptId: 'kinematic-equations', unitId: 'kinematics', title: 'Uniformly Accelerated Motion', youtubeId: 'WCR2Ki6hFf4', channel: 'Flipping Physics', durationMinutes: 12, description: 'Introduction to the kinematic equations for constant acceleration' },
  { conceptId: 'free-fall', unitId: 'kinematics', title: 'Introduction to Free Fall', youtubeId: 'vyvDzI22sOE', channel: 'Flipping Physics', durationMinutes: 10, description: 'Objects falling under gravity — what free fall really means' },
  { conceptId: 'projectile-motion', unitId: 'kinematics', title: 'Projectile Motion', youtubeId: 'aY8z2qO44WA', channel: 'Flipping Physics', durationMinutes: 15, description: 'Breaking 2D motion into horizontal and vertical components' },
  { conceptId: 'motion-graphs', unitId: 'kinematics', title: 'Position vs Time Graphs', youtubeId: 'GtoamALPOP0', channel: 'Khan Academy', durationMinutes: 10, description: 'How to read and interpret position-time, velocity-time, and acceleration-time graphs' },

  // Unit 2: Dynamics
  { conceptId: 'newtons-first-law', unitId: 'dynamics', title: "Introduction to Newton's First Law", youtubeId: '7kPRD0ow-hM', channel: 'Flipping Physics', durationMinutes: 8, description: "Understanding inertia and Newton's First Law" },
  { conceptId: 'newtons-second-law', unitId: 'dynamics', title: "Introduction to Newton's Second Law", youtubeId: 'j1TUpbGzPBQ', channel: 'Flipping Physics', durationMinutes: 10, description: 'F = ma — the most important equation in mechanics' },
  { conceptId: 'newtons-third-law', unitId: 'dynamics', title: "Introduction to Newton's Third Law", youtubeId: 'bAevUhFUhV4', channel: 'Flipping Physics', durationMinutes: 9, description: 'Action-reaction pairs and common misconceptions' },
  { conceptId: 'free-body-diagrams', unitId: 'dynamics', title: 'Introduction to Free Body Diagrams', youtubeId: '29YPIvj1zjc', channel: 'Flipping Physics', durationMinutes: 12, description: 'Step-by-step guide to drawing and using free body diagrams' },
  { conceptId: 'friction', unitId: 'dynamics', title: 'Friction — Static and Kinetic', youtubeId: 'fo_pmp5rtzo', channel: 'Flipping Physics', durationMinutes: 11, description: 'Understanding static and kinetic friction with the coefficient of friction' },
  { conceptId: 'tension-normal', unitId: 'dynamics', title: 'Normal Force and Contact Force', youtubeId: '1WOrgrIcQZU', channel: 'Khan Academy', durationMinutes: 8, description: 'Contact forces — normal force from surfaces and tension in ropes' },
  { conceptId: 'inclined-planes', unitId: 'dynamics', title: 'Inclined Planes', youtubeId: 'TC23wD34C7k', channel: 'Flipping Physics', durationMinutes: 13, description: 'Breaking forces into components on ramps and slopes' },

  // Unit 3: Circular Motion & Gravitation
  { conceptId: 'uniform-circular-motion', unitId: 'circular-motion', title: 'Uniform Circular Motion', youtubeId: 'bpFK2VCRHUs', channel: 'Flipping Physics', durationMinutes: 10, description: 'Centripetal acceleration and why objects move in circles' },
  { conceptId: 'centripetal-force', unitId: 'circular-motion', title: 'Centripetal Force Introduction', youtubeId: 'jtg8q5rrZoU', channel: 'Flipping Physics', durationMinutes: 11, description: 'The net force required for circular motion' },
  { conceptId: 'gravitational-force', unitId: 'circular-motion', title: 'Universal Gravitation', youtubeId: '391txUI76gM', channel: 'Khan Academy', durationMinutes: 9, description: "Newton's Law of Universal Gravitation — every mass attracts every other mass" },
  { conceptId: 'orbits', unitId: 'circular-motion', title: 'Orbital Motion', youtubeId: 'zPHnZFoiO0E', channel: 'Khan Academy', durationMinutes: 10, description: 'How satellites orbit and what keeps them in orbit' },

  // Unit 4: Energy
  { conceptId: 'work', unitId: 'energy', title: 'Work in Physics', youtubeId: '2WS1sG9fhOk', channel: 'Flipping Physics', durationMinutes: 9, description: 'What work means in physics — W = Fd cos θ' },
  { conceptId: 'kinetic-energy', unitId: 'energy', title: 'Introduction to Kinetic Energy', youtubeId: 'TcIMFGLqt44', channel: 'Flipping Physics', durationMinutes: 8, description: 'The energy of motion — KE = ½mv²' },
  { conceptId: 'potential-energy', unitId: 'energy', title: 'Introduction to Gravitational Potential Energy', youtubeId: 'TpAtVji1jgk', channel: 'Flipping Physics', durationMinutes: 10, description: 'Gravitational and spring potential energy' },
  { conceptId: 'conservation-of-energy', unitId: 'energy', title: 'Conservation of Energy', youtubeId: 'mhIOylZMg6Q', channel: 'Flipping Physics', durationMinutes: 12, description: 'Energy cannot be created or destroyed — solving problems with energy conservation' },
  { conceptId: 'power', unitId: 'energy', title: 'Introduction to Power', youtubeId: 'BtHLmxvP7o0', channel: 'Flipping Physics', durationMinutes: 7, description: 'Rate of energy transfer — P = W/t' },
  { conceptId: 'work-energy-theorem', unitId: 'energy', title: 'Work-Energy Theorem', youtubeId: 'BYkxKrbETb4', channel: 'Khan Academy', durationMinutes: 8, description: 'Net work equals change in kinetic energy' },

  // Unit 5: Momentum
  { conceptId: 'linear-momentum', unitId: 'momentum', title: 'Momentum', youtubeId: 'Y-QOfc2XqOk', channel: 'Flipping Physics', durationMinutes: 8, description: 'p = mv — momentum as a vector' },
  { conceptId: 'impulse', unitId: 'momentum', title: 'Impulse Introduction', youtubeId: '6myC6S2TNHw', channel: 'Flipping Physics', durationMinutes: 9, description: 'Impulse-momentum theorem — J = FΔt = Δp' },
  { conceptId: 'conservation-of-momentum', unitId: 'momentum', title: 'Introduction to Conservation of Momentum', youtubeId: 'Kf0bBxmNeec', channel: 'Flipping Physics', durationMinutes: 11, description: 'Total momentum is conserved when no external forces act' },
  { conceptId: 'collisions', unitId: 'momentum', title: 'Elastic and Inelastic Collisions', youtubeId: '53nDh4_GhA8', channel: 'Flipping Physics', durationMinutes: 14, description: 'Elastic vs inelastic collisions — momentum and energy analysis' },

  // Unit 6: Simple Harmonic Motion
  { conceptId: 'oscillations', unitId: 'shm', title: 'Simple Harmonic Motion Introduction', youtubeId: 'QVkfRELZpK0', channel: 'Flipping Physics', durationMinutes: 10, description: 'Period, frequency, and amplitude of oscillating systems' },
  { conceptId: 'springs', unitId: 'shm', title: "Hooke's Law and Springs", youtubeId: 'VFbyDCG_j18', channel: 'Flipping Physics', durationMinutes: 9, description: "Hooke's Law — F = -kx and spring oscillations" },
  { conceptId: 'pendulums', unitId: 'shm', title: 'Pendulums in Simple Harmonic Motion', youtubeId: 'vQypNfbga5U', channel: 'Flipping Physics', durationMinutes: 9, description: 'Simple pendulum period and what affects it' },
  { conceptId: 'energy-in-shm', unitId: 'shm', title: 'Energy Graphs for SHM', youtubeId: 'zJtCmpH--70', channel: 'Khan Academy', durationMinutes: 8, description: 'How KE and PE transform during oscillation' },

  // Unit 7: Torque & Rotational Motion
  { conceptId: 'angular-quantities', unitId: 'torque', title: 'Angular Velocity Introduction', youtubeId: 'ZzFtX14I9O8', channel: 'Flipping Physics', durationMinutes: 10, description: 'Angular displacement, velocity, and acceleration' },
  { conceptId: 'torque', unitId: 'torque', title: 'Torque Introduction', youtubeId: 'Tu6e9_SrzBA', channel: 'Flipping Physics', durationMinutes: 11, description: 'τ = rF sin θ — the rotational equivalent of force' },
  { conceptId: 'rotational-inertia', unitId: 'torque', title: 'Rotational Motion', youtubeId: 'fmXFWi-WfyU', channel: 'CrashCourse', durationMinutes: 12, description: 'Moment of inertia — resistance to angular acceleration' },
  { conceptId: 'rotational-dynamics', unitId: 'torque', title: "Rotational Form of Newton's Second Law", youtubeId: 'Mt5p4S3g5S4', channel: 'Flipping Physics', durationMinutes: 10, description: 'τ_net = Iα — how torque causes rotation' },
  { conceptId: 'angular-momentum', unitId: 'torque', title: 'Angular Momentum Introduction', youtubeId: 's9Yn9-P0UvY', channel: 'Flipping Physics', durationMinutes: 11, description: 'L = Iω and conservation of angular momentum' },
];

export function getVideos(unitId: string, conceptId: string): Video[] {
  return videos.filter(v => v.unitId === unitId && v.conceptId === conceptId);
}
