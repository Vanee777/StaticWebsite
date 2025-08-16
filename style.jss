const aboutUsStyles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 32,
        backgroundColor: '#f9f9f9',
        minHeight: '100vh',
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    },
    description: {
        fontSize: 18,
        color: '#555',
        maxWidth: 700,
        textAlign: 'center',
        marginBottom: 24,
    },
    teamSection: {
        marginTop: 32,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    teamHeader: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#333',
    },
    teamList: {
        display: 'flex',
        gap: 24,
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    teamMember: {
        backgroundColor: '#fff',
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
        padding: 20,
        minWidth: 180,
        textAlign: 'center',
    },
    memberName: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 6,
        color: '#222',
    },
    memberRole: {
        fontSize: 14,
        color: '#777',
    },
};

export default aboutUsStyles;