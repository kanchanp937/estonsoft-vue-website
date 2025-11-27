import { createRouter, createWebHistory } from 'vue-router'

// Pages
import HomePage from '../pages/HomePage/HomePage.vue'
import AboutUs from '../pages/AboutUsPage/AboutUs.vue'
import Services from '../pages/ServicesPage/Services.vue'
import Blogs from '../pages/BlogPage/Blog.vue'
import BlogDetails from '../pages/BlogDetails/BlogDetails.vue'
import Portfolio from '../pages/PortfolioPage/Portfolio.vue'
import ContactUs from '../pages/ContactUsPage/ContactUs.vue'
import PrivacyPolicy from '../components/PrivacyPolicy.vue'

// Service Sub-Pages
import WebDevelopment from '../pages/ServicesSubPages/WebDevelopment/WebDevelopmentPage.vue'
import MobileDevelopment from '../pages/ServicesSubPages/MobileDevelopment/MobileDevelopmentPage.vue'
import CloudServices from '../pages/ServicesSubPages/CloudServices/CloudServicesPage.vue'
import QualityAssurance from '../pages/ServicesSubPages/QualityAssurance/QualityAssurancePage.vue'
import Salesforce from '../pages/ServicesSubPages/Salesforce/SalesforcePage.vue'
import CICDDevOps from '../pages/ServicesSubPages/CI-CD-DevOps/CI_CD_DevOpsPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/aboutus',
    name: 'AboutUs',
    component: AboutUs
  },
  {
    path: '/services',
    name: 'Services',
    component: Services,
    children: [
      {
        path: 'webdevelopment',
        name: 'WebDevelopment',
        component: WebDevelopment
      },
      {
        path: 'mobiledevelopment',
        name: 'MobileDevelopment',
        component: MobileDevelopment
      },
      {
        path: 'cloudservices',
        name: 'CloudServices',
        component: CloudServices
      },
      {
        path: 'qualityassurance',
        name: 'QualityAssurance',
        component: QualityAssurance
      },
      {
        path: 'salesforce',
        name: 'Salesforce',
        component: Salesforce
      },
      {
        path: 'cicddevops',
        name: 'CICDDevOps',
        component: CICDDevOps
      }
    ]
  },
  {
    path: '/blogs',
    name: 'Blogs',
    component: Blogs
  },
  {
    path: '/blogs/:id',
    name: 'BlogDetails',
    component: BlogDetails
  },
  {
    path: '/portfolio',
    name: 'Portfolio',
    component: Portfolio
  },
  {
    path: '/contact',
    name: 'ContactUs',
    component: ContactUs
  },
  {
    path: '/privacypolicy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicy
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    } else {
      return { top: 0 }
    }
  }
})

export default router
