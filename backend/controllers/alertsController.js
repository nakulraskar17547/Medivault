const MedicalRecord = require('../models/MedicalRecord');
const Appointment = require('../models/Appointment');
const AccessGrant = require('../models/AccessGrant');

// AI-powered health insights and alerts
const getHealthAlerts = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' 
      ? req.user._id 
      : req.params.patientId;

    // Check access if doctor
    if (req.user.role === 'doctor' && patientId !== req.user._id.toString()) {
      const hasAccess = await AccessGrant.findOne({
        patientId,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (!hasAccess) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }

    const records = await MedicalRecord.find({ patientId })
      .sort({ visitDate: -1 })
      .limit(50);

    const appointments = await Appointment.find({
      patientId,
      status: 'scheduled',
      appointmentDate: { $gte: new Date() }
    }).sort({ appointmentDate: 1 });

    const alerts = [];

    // Check for abnormal vital signs
    records.forEach(record => {
      if (record.vitalSigns) {
        const vitals = record.vitalSigns;

        // High blood pressure
        if (vitals.bloodPressure) {
          const bp = vitals.bloodPressure.split('/');
          if (bp.length === 2) {
            const systolic = parseInt(bp[0]);
            const diastolic = parseInt(bp[1]);
            if (systolic > 140 || diastolic > 90) {
              alerts.push({
                type: 'warning',
                category: 'vital_signs',
                title: 'High Blood Pressure Detected',
                message: `Blood pressure reading of ${vitals.bloodPressure} on ${new Date(record.visitDate).toLocaleDateString()}`,
                severity: 'high',
                date: record.visitDate,
                recommendation: 'Please consult with your doctor about blood pressure management.'
              });
            }
          }
        }

        // High heart rate
        if (vitals.heartRate && vitals.heartRate > 100) {
          alerts.push({
            type: 'warning',
            category: 'vital_signs',
            title: 'Elevated Heart Rate',
            message: `Heart rate of ${vitals.heartRate} bpm detected on ${new Date(record.visitDate).toLocaleDateString()}`,
            severity: 'medium',
            date: record.visitDate,
            recommendation: 'Monitor your heart rate and consult if it persists.'
          });
        }

        // Low oxygen saturation
        if (vitals.oxygenSaturation && vitals.oxygenSaturation < 95) {
          alerts.push({
            type: 'warning',
            category: 'vital_signs',
            title: 'Low Oxygen Saturation',
            message: `Oxygen saturation of ${vitals.oxygenSaturation}% detected on ${new Date(record.visitDate).toLocaleDateString()}`,
            severity: 'high',
            date: record.visitDate,
            recommendation: 'Seek immediate medical attention if experiencing breathing difficulties.'
          });
        }

        // High temperature
        if (vitals.temperature && vitals.temperature > 100.4) {
          alerts.push({
            type: 'warning',
            category: 'vital_signs',
            title: 'Fever Detected',
            message: `Temperature of ${vitals.temperature}°F detected on ${new Date(record.visitDate).toLocaleDateString()}`,
            severity: 'medium',
            date: record.visitDate,
            recommendation: 'Monitor temperature and consult if it persists or worsens.'
          });
        }
      }

      // Check lab results for abnormalities
      if (record.labResults && record.labResults.length > 0) {
        record.labResults.forEach(lab => {
          // Basic anomaly detection (can be enhanced with ML)
          if (lab.result && lab.normalRange) {
            const resultValue = parseFloat(lab.result);
            const range = lab.normalRange.split('-');
            if (range.length === 2) {
              const min = parseFloat(range[0]);
              const max = parseFloat(range[1]);
              if (resultValue < min || resultValue > max) {
                alerts.push({
                  type: 'warning',
                  category: 'lab_results',
                  title: `Abnormal ${lab.testName} Result`,
                  message: `${lab.testName}: ${lab.result} ${lab.unit} (Normal: ${lab.normalRange})`,
                  severity: resultValue < min * 0.7 || resultValue > max * 1.3 ? 'high' : 'medium',
                  date: lab.date || record.visitDate,
                  recommendation: 'Please follow up with your doctor regarding this result.'
                });
              }
            }
          }
        });
      }
    });

    // Medication reminders
    const activeMedications = [];
    records.forEach(record => {
      if (record.medications) {
        record.medications.forEach(med => {
          if (!med.endDate || new Date(med.endDate) > new Date()) {
            activeMedications.push({
              ...med,
              recordId: record._id,
              visitDate: record.visitDate
            });
          }
        });
      }
    });

    // Check for medications ending soon
    activeMedications.forEach(med => {
      if (med.endDate) {
        const daysUntilEnd = Math.ceil((new Date(med.endDate) - new Date()) / (1000 * 60 * 60 * 24));
        if (daysUntilEnd <= 7 && daysUntilEnd > 0) {
          alerts.push({
            type: 'reminder',
            category: 'medication',
            title: 'Medication Ending Soon',
            message: `${med.name} will end in ${daysUntilEnd} day(s)`,
            severity: 'low',
            date: new Date(),
            recommendation: 'Consider scheduling a follow-up appointment if refill is needed.'
          });
        }
      }
    });

    // Upcoming appointment reminders
    appointments.forEach(appointment => {
      const daysUntilAppointment = Math.ceil((new Date(appointment.appointmentDate) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysUntilAppointment <= 3 && daysUntilAppointment >= 0) {
        alerts.push({
          type: 'reminder',
          category: 'appointment',
          title: 'Upcoming Appointment',
          message: `Appointment scheduled for ${new Date(appointment.appointmentDate).toLocaleDateString()} at ${appointment.appointmentTime}`,
          severity: 'low',
          date: appointment.appointmentDate,
          appointmentId: appointment._id,
          recommendation: 'Please confirm your appointment and prepare any questions for your doctor.'
        });
      }
    });

    // Check for gaps in care (no visits in last 6 months)
    if (records.length > 0) {
      const lastVisit = new Date(records[0].visitDate);
      const daysSinceLastVisit = Math.ceil((new Date() - lastVisit) / (1000 * 60 * 60 * 24));
      if (daysSinceLastVisit > 180) {
        alerts.push({
          type: 'info',
          category: 'care_gap',
          title: 'Long Time Since Last Visit',
          message: `It has been ${Math.floor(daysSinceLastVisit / 30)} months since your last visit`,
          severity: 'low',
          date: lastVisit,
          recommendation: 'Consider scheduling a routine check-up to maintain your health.'
        });
      }
    }

    // Sort alerts by severity and date
    const severityOrder = { high: 3, medium: 2, low: 1 };
    alerts.sort((a, b) => {
      const severityDiff = severityOrder[b.severity] - severityOrder[a.severity];
      if (severityDiff !== 0) return severityDiff;
      return new Date(b.date) - new Date(a.date);
    });

    // Get recent alerts (last 30 days)
    const recentAlerts = alerts.filter(alert => {
      const alertDate = new Date(alert.date);
      const daysAgo = (new Date() - alertDate) / (1000 * 60 * 60 * 24);
      return daysAgo <= 30;
    });

    res.json({
      totalAlerts: alerts.length,
      recentAlerts: recentAlerts.slice(0, 10),
      allAlerts: alerts,
      activeMedications: activeMedications.length,
      upcomingAppointments: appointments.length
    });
  } catch (error) {
    console.error('Get health alerts error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getHealthAlerts
};

