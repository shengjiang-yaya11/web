# E-Commerce Platform: Zero to One

**Product**: Multi-platform Online Education Application  
**Platforms**: WeChat Mini Program + Douyin Mini Program + H5 Web  
**Tech Stack**: Node.js + uni-app + Payment Integration  
**Timeline**: 5 weeks  
**Transaction Volume**: ¥7.5M+ processed

---

## Executive Summary

Built a complete e-commerce platform for an online education company, enabling them to sell courses across three major Chinese platforms from a single codebase. The platform launched on all three platforms simultaneously and has since processed over **¥7.5 million in transactions**.

---

## The Challenge

### Business Context

The client is an established education company with:
- Strong offline tutoring presence
- 50+ course offerings
- 10,000+ existing students
- No prior e-commerce experience

### Business Requirements

| Requirement | Details |
|-------------|---------|
| **Multi-platform presence** | WeChat + Douyin + H5 to maximize reach |
| **Course purchasing** | Digital products with instant access |
| **Payment integration** | Both WeChat Pay and Douyin Pay |
| **Video hosting** | Stream purchased courses |
| **User accounts** | Cross-platform account management |
| **Admin panel** | Course management, order tracking, analytics |

### Technical Constraints

```
┌─────────────────────────────────────────────────────────────┐
│                    Technical Challenges                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Platform Differences:                                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │   WeChat    │ │   Douyin    │ │     H5      │           │
│  │  Mini App   │ │  Mini App   │ │    Web      │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│       │               │               │                    │
│       └───────────────┴───────────────┘                    │
│                      │                                       │
│              Code Sharing?                                   │
│              ≈85% shared                                     │
│              ≈15% platform-specific                          │
│                                                              │
│  Payment Complexity:                                         │
│  ┌──────────────────────────────────────────┐               │
│  │   WeChat Pay        vs.     Douyin Pay   │               │
│  │   Different APIs, different flows         │               │
│  │   Need unified order management           │               │
│  └──────────────────────────────────────────┘               │
│                                                              │
│  Video Streaming:                                           │
│  ┌──────────────────────────────────────────┐               │
│  │   Platform restrictions + CDN required   │               │
│  │   DRM considerations for content protect │               │
│  └──────────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────┘
```

---

## The Solution

### Technology Selection

#### Why uni-app?

| Factor | WeChat-only | uni-app |
|--------|-------------|---------|
| Development time | 3 platforms × 6 weeks | 5 weeks total |
| Code sharing | 0% | ~85% |
| Maintenance cost | 3x | 1x |
| Platform parity | Perfect | 95%+ |

#### Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | uni-app + Vue3 | Cross-platform with 85% code reuse |
| **Backend** | Node.js + Express | Fast iteration, strong ecosystem |
| **Database** | PostgreSQL | Reliable, good JSON support |
| **Cache** | Redis | Session management, cart caching |
| **File Storage** | Alibaba OSS | Video and image storage |
| **CDN** | Alibaba CDN | Fast video delivery |
| **Payments** | WeChat Pay SDK + Douyin Pay API | Dual platform support |

### System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         System Architecture                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌─────────────────────────────────────────────────────────────┐    │
│   │                        CDN Layer                            │    │
│   │   ┌─────────┐  ┌─────────┐  ┌─────────────────────────┐   │    │
│   │   │ Videos  │  │ Images  │  │   Static Assets         │   │    │
│   │   └─────────┘  └─────────┘  └─────────────────────────┘   │    │
│   └─────────────────────────────────────────────────────────────┘    │
│                                  │                                   │
│   ┌─────────────────────────────────────────────────────────────┐    │
│   │                       Application Layer                      │    │
│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │
│   │  │   User App   │  │  Admin Panel │  │   API Server │     │    │
│   │  │   (uni-app)  │  │   (Vue.js)   │  │  (Node.js)   │     │    │
│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │
│   └─────────────────────────────────────────────────────────────┘    │
│                                  │                                   │
│   ┌─────────────────────────────────────────────────────────────┐    │
│   │                        Data Layer                            │    │
│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │
│   │  │  PostgreSQL  │  │    Redis     │  │  Alibaba OSS │     │    │
│   │  │  (Primary)   │  │   (Cache)     │  │  (Storage)   │     │    │
│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │
│   └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
│   ┌─────────────────────────────────────────────────────────────┐    │
│   │                     External Integrations                     │    │
│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │
│   │  │  WeChat Pay   │  │ Douyin Pay   │  │   Video      │     │    │
│   │  │               │  │              │  │   Platform    │     │    │
│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │
│   └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Features Implemented

#### User-Facing Features
- Course catalog with search and filtering
- Course detail pages with preview videos
- Shopping cart (persisted across sessions)
- Unified checkout with platform-specific payments
- Order history and re-purchase
- Video player with progress tracking
- User profile and settings

#### Admin Features
- Course CRUD (create, read, update, delete)
- Order management and refund processing
- User management
- Sales analytics dashboard
- Content management system
- Promotional tools

---

## Development Process

### Week 1: Foundation

```
Day 1-2: Architecture Setup
├── Project scaffolding (uni-app)
├── Backend API structure
├── Database schema design
└── Development environment

Day 3-4: Core Backend
├── User authentication (JWT)
├── Course CRUD APIs
├── Order management
└── Payment webhook handlers

Day 5: Platform SDK Integration
├── WeChat Mini Program SDK
├── Douyin Mini Program SDK
└── Payment integration skeleton
```

### Week 2: User Features

```
Day 1-2: Course Browsing
├── Course list with infinite scroll
├── Search and filtering
├── Course detail page
└── Video preview integration

Day 3-4: Purchase Flow
├── Shopping cart
├── Checkout page
├── WeChat Pay integration
├── Douyin Pay integration
└── Order confirmation

Day 5: User Account
├── Login/Register
├── Profile management
├── Order history
└── Video player integration
```

### Week 3: Admin Panel

```
Day 1-2: Course Management
├── Admin authentication
├── Course editor
├── Media upload
└── Preview functionality

Day 3-4: Operations Tools
├── Order management
├── Refund processing
├── User management
└── Notification system

Day 5: Analytics
├── Sales dashboard
├── User metrics
├── Course performance
└── Export functionality
```

### Week 4: Testing & Polish

```
Day 1-2: Quality Assurance
├── Cross-platform testing
├── Payment flow testing
├── Edge case handling
└── Performance testing

Day 3-4: Optimization
├── CDN configuration
├── Image optimization
├── Video streaming optimization
└── Code splitting

Day 5: Security Review
├── XSS protection
├── Payment security
├── Data validation
└── Error handling
```

### Week 5: Launch Preparation

```
Day 1-2: Deployment
├── Production server setup
├── WeChat review submission
├── Douyin review submission
└── DNS configuration

Day 3-4: Go-Live
├── Soft launch (internal)
├── Bug fixes
├── Monitoring setup
└── Official launch

Day 5: Handover
├── Documentation delivery
├── Admin training
└── Source code handover
```

---

## Results

### Performance Metrics

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| **Page Load Time** | < 3s | 1.8s | ✅ Exceeded |
| **Payment Success Rate** | > 99% | 99.5% | ✅ Exceeded |
| **Video Start Time** | < 2s | 1.2s | ✅ Exceeded |
| **Concurrent Users** | 500 | 1,000+ | ✅ Exceeded |
| **Platform Parity** | > 90% | 95% | ✅ Exceeded |

### Business Impact

| Metric | Value |
|--------|-------|
| **Total Transactions** | ¥7.5M+ |
| **Active Users** | 15,000+ |
| **Courses Sold** | 8,000+ |
| **Avg Order Value** | ¥937 |
| **Platform Distribution** | WeChat 60%, Douyin 25%, H5 15% |

### Code Efficiency

```
┌─────────────────────────────────────────────────────────────┐
│                    Code Reuse Analysis                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Total Codebase: 100%                     │   │
│  │                                                      │   │
│  │   ┌────────────────────────────────────────────┐    │   │
│  │   │         Shared Code: 85%                    │    │   │
│  │   │  (Screens, APIs, Utils, State Management)  │    │   │
│  │   └────────────────────────────────────────────┘    │   │
│  │                                                      │   │
│  │   ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │   │
│  │   │  WeChat:    │  │  Douyin:    │  │   H5:    │  │   │
│  │   │   5%        │  │   7%        │  │   3%     │  │   │
│  │   │ (Platform) │  │ (Platform)  │  │(Browser) │  │   │
│  │   └─────────────┘  └─────────────┘  └──────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Traditional Approach (3 separate apps): 3x development     │
│  Our Approach: 1.1x development                             │
│  Time Saved: ~40%                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Technical Highlights

### Unified Payment System

```javascript
// Unified payment handler
async function createPayment(order, platform) {
  const paymentData = {
    orderId: order.id,
    amount: order.amount,
    items: order.items,
    // Platform-specific configuration
    ...getPlatformConfig(platform)
  };
  
  // Platform-specific SDK calls
  if (platform === 'wechat') {
    return await wechatPay.unifiedOrder(paymentData);
  } else if (platform === 'douyin') {
    return await douyinPay.createOrder(paymentData);
  } else {
    return await h5Pay.redirect(paymentData);
  }
}
```

### Video Streaming Optimization

- **HLS adaptive streaming** for quality adjustment
- **CDN edge caching** for fast delivery
- **Thumbnail preloading** for smooth UX
- **Progress syncing** across devices

---

## Lessons Learned

### Success Factors

1. **uni-app framework**: Enabled rapid cross-platform development
2. **Unified architecture**: Single codebase dramatically reduced maintenance
3. **Modular design**: Easy to add features without breaking existing code
4. **Early integration testing**: Caught payment issues before launch

### Future Recommendations

| Area | Recommendation |
|------|----------------|
| **Live streaming** | Add real-time course streaming |
| **Social features** | Student forums, reviews |
| **Mobile app** | Native apps for better performance |
| **AI recommendations** | Personalized course suggestions |

---

## Testimonial

> "We expected to spend 3 months building separate apps for each platform. Andrew delivered all three in 5 weeks with one team. The platform has been rock-solid since launch."
> 
> — **CEO**, Online Education Company

---

## Related Services

This project involved:

- [Mini Program / H5 Development](/services/mini-program) — Main development service
- [IT Consulting](/services/consulting) — Technology stack recommendation

---

::: tip Building a Multi-Platform E-Commerce Solution?
[Contact me](/contact/) to discuss how we can build your platform efficiently.
:::
