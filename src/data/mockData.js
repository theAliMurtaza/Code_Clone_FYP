export const mockProjects = [
  {
    id: 'proj-001',
    name: 'E-Commerce Backend',
    language: 'Python',
    files: 142,
    lines: 28400,
    status: 'completed',
    clones: 23,
    precision: 91.2,
    recall: 87.4,
    f1: 89.3,
    createdAt: '2025-04-28T10:20:00Z',
    duration: '4m 32s',
  },
  {
    id: 'proj-002',
    name: 'Inventory Service',
    language: 'Java',
    files: 88,
    lines: 14200,
    status: 'completed',
    clones: 11,
    precision: 93.5,
    recall: 89.1,
    f1: 91.3,
    createdAt: '2025-04-26T14:00:00Z',
    duration: '2m 18s',
  },
  {
    id: 'proj-003',
    name: 'Banking API',
    language: 'Java',
    files: 310,
    lines: 97300,
    status: 'processing',
    clones: null,
    precision: null,
    recall: null,
    f1: null,
    createdAt: '2025-04-29T09:10:00Z',
    duration: null,
    progress: 62,
  },
  {
    id: 'proj-004',
    name: 'Data Pipeline',
    language: 'Python',
    files: 55,
    lines: 8100,
    status: 'completed',
    clones: 7,
    precision: 88.0,
    recall: 83.2,
    f1: 85.5,
    createdAt: '2025-04-22T16:45:00Z',
    duration: '1m 55s',
  },
  {
    id: 'proj-005',
    name: 'Auth Service',
    language: 'Java',
    files: 204,
    lines: 51600,
    status: 'failed',
    clones: null,
    precision: null,
    recall: null,
    f1: null,
    createdAt: '2025-04-20T11:00:00Z',
    duration: null,
    errorMsg: 'GPU memory exhausted during embedding phase.',
  },
];

export const mockClonePairs = [
  {
    id: 'cp-001',
    projectId: 'proj-001',
    score: 0.965,
    fileA: { name: 'cart_service.py', lines: '45-88' },
    fileB: { name: 'order_service.py', lines: '102-147' },
    codeA: `def calculate_total(items):
    subtotal = 0
    for item in items:
        subtotal += item['price'] * item['qty']
    tax = subtotal * 0.08
    discount = apply_discount(subtotal)
    return subtotal + tax - discount

def apply_discount(amount):
    if amount > 100:
        return amount * 0.05
    return 0`,
    codeB: `def compute_order_total(line_items):
    base_cost = 0
    for entry in line_items:
        base_cost += entry['unit_price'] * entry['quantity']
    sales_tax = base_cost * 0.08
    promo = get_discount(base_cost)
    return base_cost + sales_tax - promo

def get_discount(total):
    if total > 100:
        return total * 0.05
    return 0`,
    type: 'Type-4',
    languages: ['Python', 'Python'],
  },
  {
    id: 'cp-002',
    projectId: 'proj-001',
    score: 0.923,
    fileA: { name: 'auth.py', lines: '12-34' },
    fileB: { name: 'middleware/session.py', lines: '67-89' },
    codeA: `def validate_token(token):
    try:
        payload = jwt.decode(token, SECRET_KEY)
        user_id = payload.get('user_id')
        if not user_id:
            raise AuthError('Invalid token payload')
        return User.find(user_id)
    except jwt.ExpiredSignatureError:
        raise AuthError('Token expired')`,
    codeB: `def verify_session(session_token):
    try:
        data = jwt.decode(session_token, APP_SECRET)
        uid = data.get('user_id')
        if not uid:
            raise SessionError('Malformed session data')
        return UserModel.get_by_id(uid)
    except jwt.ExpiredSignatureError:
        raise SessionError('Session has expired')`,
    type: 'Type-4',
    languages: ['Python', 'Python'],
  },
  {
    id: 'cp-003',
    projectId: 'proj-002',
    score: 0.887,
    fileA: { name: 'UserRepository.java', lines: '22-48' },
    fileB: { name: 'ProductRepository.java', lines: '18-44' },
    codeA: `public User findById(int id) {
    String sql = "SELECT * FROM users WHERE id = ?";
    try (PreparedStatement stmt = conn.prepareStatement(sql)) {
        stmt.setInt(1, id);
        ResultSet rs = stmt.executeQuery();
        if (rs.next()) {
            return mapRow(rs);
        }
    } catch (SQLException e) {
        throw new RepositoryException("Query failed", e);
    }
    return null;
}`,
    codeB: `public Product findById(int id) {
    String query = "SELECT * FROM products WHERE id = ?";
    try (PreparedStatement ps = conn.prepareStatement(query)) {
        ps.setInt(1, id);
        ResultSet rs = ps.executeQuery();
        if (rs.next()) {
            return mapToProduct(rs);
        }
    } catch (SQLException ex) {
        throw new RepositoryException("Lookup failed", ex);
    }
    return null;
}`,
    type: 'Type-4',
    languages: ['Java', 'Java'],
  },
];

export const mockMetrics = {
  totalFragments: 1420,
  totalClones: 41,
  avgSimilarity: 0.913,
  precisionOverall: 91.2,
  recallOverall: 86.6,
  f1Overall: 88.8,
  processingTime: '6m 45s',
  breakdown: {
    type4: 41,
    crossLang: 8,
  },
  phaseTimings: [
    { phase: 'Ingestion', ms: 1200 },
    { phase: 'Tokenization', ms: 8400 },
    { phase: 'Embedding', ms: 185000 },
    { phase: 'Comparison', ms: 21000 },
    { phase: 'Reporting', ms: 900 },
  ],
  similarityDistribution: [
    { range: '0.70-0.75', count: 3 },
    { range: '0.75-0.80', count: 5 },
    { range: '0.80-0.85', count: 9 },
    { range: '0.85-0.90', count: 12 },
    { range: '0.90-0.95', count: 7 },
    { range: '0.95-1.00', count: 5 },
  ],
  langDistribution: [
    { lang: 'Python', count: 25, color: '#f59e0b' },
    { lang: 'Java',   count: 16, color: '#8b5cf6' },
  ],
};

export const languages = ['Python', 'Java'];

export const benchmarkResults = [
  { tool: 'LLM-Enhanced (Ours)', precision: 91.2, recall: 86.6, f1: 88.8, color: '#22c55e' },
  { tool: 'SourcererCC',         precision: 78.4, recall: 74.1, f1: 76.2, color: '#8b5cf6' },
  { tool: 'Deckard',             precision: 72.1, recall: 68.9, f1: 70.5, color: '#06b6d4' },
  { tool: 'NiCad',               precision: 81.3, recall: 70.2, f1: 75.4, color: '#f59e0b' },
];
