import React from 'react';
import styles from './Membership.styles';

const Card = ({ title, value, subtitle, bgColor, icon, iconBg, subtitleColor, borderColor }) => (
  <div style={{
    ...styles.card,
    backgroundColor: bgColor,
    borderRadius: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    borderBottom: `5px solid ${borderColor}`,
    padding: 0,
    minWidth: 270,
    minHeight: 140,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    margin: '0 8px',
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '22px 22px 0 22px' }}>
      <div>
        <div style={{ fontWeight: 600, fontSize: 20, color: '#555', marginBottom: 0 }}>{title}</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#111', margin: '8px 0 0 0', letterSpacing: '-1px' }}>{value}</div>
      </div>
      <div style={{ ...styles.iconWrap, backgroundColor: iconBg, marginTop: 0 }}>
        <img src={icon} alt="icon" style={{ width: 32, height: 32 }} />
      </div>
    </div>
    <div style={{
      ...styles.cardSubtitle,
      color: subtitleColor,
      fontSize: 16,
      fontWeight: 500,
      padding: '0 22px 16px 22px',
      marginTop: 24,
      borderRadius: '0 0 16px 16px',
    }}>{subtitle}</div>
  </div>
);

export default Card;
