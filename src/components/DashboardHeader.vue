<template>
  <header class="dashboard-header">
    <div class="header-center">
      <div class="left-section">
        <div class="logo-container">
          <RouterLink to="/">
            <img :src="estonsoft" alt="Logo" class="logo" />
          </RouterLink>
        </div>
      </div>
    </div>

    <div class="right-icons">
      <div class="social-icons-wrapper">
        <SocialIcons direction="column" :iconColor="iconColor" />
      </div>
      <div class="mobile-menu-wrapper" :style="{ color: finalColor }">
        <div class="menu-toggle mobile-only" @click="toggleMenu">
          <component :is="menuOpen ? CloseIcon : MenuIcon" />
        </div>
        <!-- Mobile menu overlay -->
        <div v-if="menuOpen && isMobile" class="mobile-tech-dropdown-overlay">
          <div class="mobile-tech-dropdown">
            <div class="mobile-tech-header">
              <div class="mobile-tech-header-left">
                <RouterLink to="/">
                  <img :src="estonsoft" alt="Logo" class="mobile-tech-logo" />
                </RouterLink>
              </div>
              <div class="mobile-tech-header-right">
                <button class="mobile-tech-close" @click="closeMenu">
                  <component :is="CloseIcon" />
                </button>
              </div>
            </div>
            <div class="mobile-tech-list">
              <!-- Main menu list or submenu -->
              <!-- Main menu: show sections, unless Technology tab is clicked -->
              <template v-if="!showTechSubmenu && mobileOpenTechSub === null">
                <div v-for="section in sections" :key="section.path" class="mobile-tech-item">
                  <div class="mobile-tech-main">
                    <span
                      @click="handleMobileSectionClick(section)"
                      style="cursor: pointer"
                    >
                      {{ section.name }}
                    </span>
                    <span
                      v-if="section.name === 'Technology'"
                      class="mobile-tech-arrow"
                      @click.stop="showTechSubmenu = true"
                    >
                      &gt;
                    </span>
                  </div>
                </div>
              </template>
              <!-- Technology submenu list -->
              <div v-else-if="showTechSubmenu && mobileOpenTechSub === null" class="mobile-tech-submenu-list">
                <button class="mobile-tech-back" @click="showTechSubmenu = false">
                  <span>&larr;</span> Back
                </button>
                <div v-for="(service, sIdx) in technologyMenuData[0].dropdown" :key="service.title" class="mobile-tech-item">
                  <div class="mobile-tech-main">
                    <span
                      @click="navigateToTech(service.title)"
                      style="cursor: pointer"
                    >
                      {{ service.title }}
                    </span>
                    <span
                      class="mobile-tech-arrow"
                      @click.stop="mobileOpenTechSub = sIdx"
                    >
                      &gt;
                    </span>
                  </div>
                </div>
              </div>
              <!-- Offered Services/Tech Stack for selected tech category -->
              <div v-else class="mobile-tech-submenu">
                <button class="mobile-tech-back" @click="mobileOpenTechSub = null">
                  <span>&larr;</span> Back
                </button>
                <div class="mobile-tech-col">
                  <div class="mobile-tech-col-title">Offered Services</div>
                  <ul class="mobile-tech-list">
                    <li
                      v-for="srv in technologyMenuData[0].dropdown[mobileOpenTechSub].offeredServices"
                      :key="srv.label"
                      class="mobile-tech-list-item"
                      @click="navigateToService(technologyMenuData[0].dropdown[mobileOpenTechSub].title, 'services')"
                      style="cursor: pointer"
                    >
                      <span class="mobile-tech-icon">
                        <img v-if="srv.isSvg && typeof srv.icon === 'string'" :src="srv.icon" :alt="srv.label" />
                        <component v-else :is="srv.icon" />
                      </span>
                      <span>{{ srv.label }}</span>
                    </li>
                  </ul>
                </div>
                <div class="mobile-tech-col">
                  <div class="mobile-tech-col-title">Tech Stack</div>
                  <ul class="mobile-tech-list">
                    <li
                      v-for="tech in technologyMenuData[0].dropdown[mobileOpenTechSub].techStack"
                      :key="tech.label"
                      class="mobile-tech-list-item"
                      @click="navigateToService(technologyMenuData[0].dropdown[mobileOpenTechSub].title, 'techStack')"
                      style="cursor: pointer"
                    >
                      <span class="mobile-tech-icon">
                        <img :src="tech.image" :alt="tech.label" style="width: 20px; height: 20px; vertical-align: middle; display: inline-block" />
                      </span>
                      <span>{{ tech.label }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Desktop nav -->
        <nav v-else :class="['nav-links', { open: menuOpen }]">
          <div
            v-for="section in sections"
            :key="section.path"
            :class="['nav-item', { 'has-dropdown': section.name === 'Technology' }]"
            @mouseleave="handleMouseLeave(section)"
            @mouseenter="handleMouseEnter(section)"
          >
            <div
              class="nav-link-wrapper"
              @click="handleNavClick($event, section)"
              :style="{ cursor: section.name === 'Technology' ? 'pointer' : undefined }"
            >
              <span
                v-if="section.name === 'Technology'"
                :class="['nav-link', { active: (technologyDropdownOpen && !isMobile) || (isMobile && mobileTechMenuOpen), bold: true }]"
              >
                {{ section.name }}
              </span>
              <RouterLink
                v-else
                :to="section.path"
                :class="['nav-link', { active: currentPath === section.path }]"
              >
                {{ section.name }}
              </RouterLink>
            </div>
            <!-- Technology Tab Dropdown - Desktop -->
            <Teleport v-if="section.name === 'Technology' && technologyDropdownOpen && !isMobile" to="body">
              <div class="dropdown-menu technology-dropdown-menu">
                <div class="newheader-submenu-list">
                  <div
                    v-for="(service, sIdx) in technologyMenuData[0].dropdown"
                    :key="service.title"
                    :class="['newheader-submenu-title', { active: openTechSub === sIdx }]"
                    @mouseenter="openTechSub = sIdx"
                    @click="navigateToTech(service.title)"
                    style="cursor: pointer"
                    tabindex="0"
                  >
                    {{ service.title }}
                  </div>
                </div>
                <div v-if="openTechSub !== null" class="newheader-tech-multicol">
                  <div class="newheader-tech-col">
                    <div class="newheader-tech-col-title">Offered Services</div>
                    <ul class="newheader-tech-list">
                      <li
                        v-for="srv in technologyMenuData[0].dropdown[openTechSub].offeredServices"
                        :key="srv.label"
                        class="newheader-tech-list-item"
                        @click="navigateToService(technologyMenuData[0].dropdown[openTechSub].title, 'services')"
                        style="cursor: pointer"
                      >
                        <span class="newheader-tech-icon">
                          <img v-if="srv.isSvg && typeof srv.icon === 'string'" :src="srv.icon" :alt="srv.label" style="width: 20px; height: 20px; vertical-align: middle; display: inline-block" />
                          <component v-else :is="srv.icon" />
                        </span> {{ srv.label }}
                      </li>
                    </ul>
                  </div>
                  <div class="newheader-tech-col">
                    <div class="newheader-tech-col-title">Tech Stack</div>
                    <ul class="newheader-tech-list">
                      <li
                        v-for="tech in technologyMenuData[0].dropdown[openTechSub].techStack"
                        :key="tech.label"
                        class="newheader-tech-list-item"
                        @click="navigateToService(technologyMenuData[0].dropdown[openTechSub].title, 'techStack')"
                        style="cursor: pointer"
                      >
                        <span class="newheader-tech-icon">
                          <img :src="tech.image" :alt="tech.label" style="width: 20px; height: 20px; vertical-align: middle; display: inline-block" />
                        </span> {{ tech.label }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Teleport>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu as MenuIcon, X as CloseIcon } from 'lucide-vue-next'
import SocialIcons from './SocialIcons.vue'
import estonsoft from '../assets/estonsoftlogo.svg'

// Import all service icons
import FrontendDevelopment from '../assets/breadcrumb_12098294.svg'
import BackendDevelopment from '../assets/black-box_13092109.svg'
import SalesforceWeb from '../assets/technology_10644653.svg'
import ThirdPartyServices from '../assets/teamwork_9161754.svg'
import DeploymentAndHosting from '../assets/cloud-computing_5993762.svg'
import MaintenanceAndUpdates from '../assets/reboot_11494716.svg'

// Web Development tech stack images
import reactlogo from '../assets/logo/Reactlogo.png'
import vuelogo from '../assets/logo/vuelogo.png'
import angularlogo from '../assets/logo/angularlogo.png'
import nodelogo from '../assets/logo/NodeJslogo.png'
import pythonlogo from '../assets/logo/pythonlogo.png'
import exlogo from '../assets/logo/exlogo.png'
import javalogo from '../assets/logo/javalogo.png'
import phplogo from '../assets/logo/PHPlogo.png'
import cSharplogo from '../assets/logo/cSharplogo.png'
import nextlogo from '../assets/logo/nextjslogo.png'

// Mobile Development Service Icons
import androiedDevelopment from '../assets/androiedDevelopment.svg'
import iosDevelopment from '../assets/iosDevelopment.svg'
import FlutterDevelopment from '../assets/FlutterDevelopment.svg'
import ReactNativeDevelopment from '../assets/ReactNativeDevelopment.svg'
import XamarinMAUIDevelopment from '../assets/XamarinMAUIDevelopment.svg'
import mobileAppMigration from '../assets/mobileAppMigration.svg'

// Mobile Development tech stack images
import kotlinlogo from '../assets/logo/kotlinlogo.png'
import dartlogo from '../assets/logo/dartlogo.png'
import swiftlogo from '../assets/logo/Swiftlogo.png'
import netlogo from '../assets/logo/.netlogo.png'
import objectiveClogo from '../assets/logo/objectiveClogo.png'
import firebaselogo from '../assets/logo/firebaselogo.png'

// Cloud Services Service Icons
import cloudServices from '../assets/CloudServices.svg'
import awsServices from '../assets/awsServices.svg'
import GCPServices from '../assets/GCPServices.svg'
import AzureServices from '../assets/AzureServices.svg'

// Cloud Services tech stack images
import awslogo from '../assets/logo/awslogo.png'
import microsoftazurelogo from '../assets/logo/microsoftazurelogo.png'
import gcplogo from '../assets/logo/gcplogo.png'
import ibmcloudlogo from '../assets/logo/ibmcloudlogo.png'
import oraclecloudlogo from '../assets/logo/oraclecloudlogo.png'
import virtualmachinelogo from '../assets/logo/virtualmachinelogo.png'
import clouddatabaselogo from '../assets/logo/clouddatabaselogo.png'
import cloudstoragelogo from '../assets/logo/cloudstoragelogo.png'
import cloudmonitoringanalyticslogo from '../assets/logo/cloudmonitoringanalyticslogo.png'

// Quality Assurance Service Icons
import SalesforceTesting from '../assets/SalesforceTesting.svg'
import CloudServicesQA from '../assets/CloudServicesQA.svg'
import MobileAppsQA from '../assets/MobileAppsQA.svg'
import WebDevelopmentQA from '../assets/WebDevelopmentQA.svg'
import CICDandDevOpsTesting from '../assets/CI-CDandDevOpsTesting.svg'
import PerformanceandSecurityTesting from '../assets/PerformanceandSecurityTesting.svg'

// Quality Assurance tech stack images
import seleniumlogo from '../assets/logo/seleniumlogo.png'
import junitlogo from '../assets/logo/junitlogo.png'
import testnglogo from '../assets/logo/testnglogo.png'
import postmanlogo from '../assets/logo/postmanlogo.png'
import Jenkinslogo from '../assets/logo/Jenkinslogo.png'
import appiumlogo from '../assets/logo/appiumlogo.png'
import cypresslogo from '../assets/logo/cypresslogo.png'
import qtestlogo from '../assets/logo/qtestlogo.png'
import bugzillalogo from '../assets/logo/bugzillalogo.png'
import jiralogo from '../assets/logo/jiralogo.png'

// Salesforce Service Icons
import SalesforceDevelopment from '../assets/SalesforceDevelopment.svg'
import ApexProgramming from '../assets/ApexProgramming.svg'
import SalesforceLWC from '../assets/Salesforce(LWC).svg'
import SalesforceIntegration from '../assets/SalesforceIntegration.svg'
import SalesforceCustomObjectsFields from '../assets/SalesforceCustomObjects&Fields.svg'
import SalesforceDataMigration from '../assets/SalesforceDataMigration.svg'

// Salesforce tech stack images
import lwclogo from '../assets/logo/lwclogo.png'
import apexlogo from '../assets/logo/apexlogo.png'
import salesforceAPIlogo from '../assets/logo/salesforceAPIlogo.png'
import SalesforceLightingExperience from '../assets/logo/SalesforceLightingExperience.png'
import visualforcelogo from '../assets/logo/visualforcelogo.png'
import salesforceintegrationlogo from '../assets/logo/salesforceintegrationlogo.png'
import Salesforcecustomizationlogo from '../assets/logo/Salesforcecustomizationlogo.png'
import salesforceSDKlogo from '../assets/logo/salesforceSDKlogo.png'
import salesforcesDataloaderlogo from '../assets/logo/salesforcesDataloaderlogo.png'
import salesforceappexchangelogo from '../assets/logo/salesforceappexchangelogo.png'

// CI/CD DevOps Service Icons
import CloudDevOpsServices from '../assets/CloudDevOpsServices.svg'
import AWSDevopsServices from '../assets/AWSDevopsServices.svg'
import GCPDevopsServices from '../assets/GCPDevopsServices.svg'
import AzureDevopsServices from '../assets/AzureDevopsServices.svg'

// CI/CD DevOps tech stack images
import jenkinslogo from '../assets/logo/Jenkinslogo.png'
import gitlablogo from '../assets/logo/gitlablogo.png'
import circlecilogo from '../assets/logo/circlecilogo.png'
import TravisCILogo from '../assets/logo/TravisCILogo.png'
import awsCodePipelinelogo from '../assets/logo/awsCodePipelinelogo.png'
import githubActionslogo from '../assets/logo/githubActionslogo.png'
import azuredevopslogo from '../assets/logo/azuredevopslogo.png'
import dockerkuberneteslogo from '../assets/logo/dockerkuberneteslogo.png'
import terraformlogo from '../assets/logo/terraformlogo.png'
import helmChartslogo from '../assets/logo/helmChartslogo.png'

const props = defineProps({
  iconColor: {
    type: String,
    default: null
  }
})

const route = useRoute()
const router = useRouter()

const dropdownCloseTimeout = ref(null)
const menuOpen = ref(false)
const technologyDropdownOpen = ref(false)
const openTechSub = ref(0)
const mobileTechMenuOpen = ref(false)
const mobileOpenTechSub = ref(null)
const showTechSubmenu = ref(false)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)

const sections = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/aboutus" },
  { name: "Services", path: "/services" },
  { name: "Technology", path: "/technology" },
  { name: "Blogs", path: "/blogs" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact Us", path: "/contact" }
]

const getTechnologyPath = (title, section) => {
  const titleToPath = {
    "Web Development": "/services/webdevelopment",
    "Mobile Development": "/services/mobiledevelopment",
    "Cloud Services": "/services/cloudservices",
    "Quality Assurance": "/services/qualityassurance",
    "Salesforce": "/services/salesforce",
    "CI/CD DevOps": "/services/cicddevops"
  }

  const sectionIds = {
    "Web Development": {
      services: "#webdevservices",
      techStack: "#webtechcards"
    },
    "Mobile Development": {
      services: "#mobileservices",
      techStack: "#mobiletechcards"
    },
    "Cloud Services": {
      services: "#cloudservices",
      techStack: "#cloudservicestechcards"
    },
    "Quality Assurance": {
      services: "#qaservices",
      techStack: "#qatechcards"
    },
    "Salesforce": {
      services: "#salesforceservices",
      techStack: "#salesforcetechcard"
    },
    "CI/CD DevOps": {
      services: "#cicdservices",
      techStack: "#cicdtechcards"
    }
  }

  const basePath = titleToPath[title] || "/services"
  if (section && sectionIds[title]) {
    return `${basePath}${sectionIds[title][section]}`
  }
  return basePath
}

const technologyMenuData = [
  {
    label: "Technology",
    dropdown: [
      {
        title: "Web Development",
        offeredServices: [
          { label: "Frontend Development", icon: FrontendDevelopment, isSvg: true },
          { label: "Backend Development", icon: BackendDevelopment, isSvg: true },
          { label: "Salesforce Web Component", icon: SalesforceWeb, isSvg: true },
          { label: "Integration of Third-Party Services", icon: ThirdPartyServices, isSvg: true },
          { label: "Deployment and Hosting", icon: DeploymentAndHosting, isSvg: true },
          { label: "Maintenance and Updates", icon: MaintenanceAndUpdates, isSvg: true }
        ],
        techStack: [
          { label: "React", image: reactlogo },
          { label: "Vue", image: vuelogo },
          { label: "Angular", image: angularlogo },
          { label: "Node.js", image: nodelogo },
          { label: "Python", image: pythonlogo },
          { label: "Express.js", image: exlogo },
          { label: "Java", image: javalogo },
          { label: "PHP", image: phplogo },
          { label: "C#", image: cSharplogo },
          { label: "Next.js", image: nextlogo }
        ]
      },
      {
        title: "Mobile Development",
        offeredServices: [
          { label: "Android Development", icon: androiedDevelopment, isSvg: true },
          { label: "iOS Development", icon: iosDevelopment, isSvg: true },
          { label: "Flutter Development", icon: FlutterDevelopment, isSvg: true },
          { label: "React Native Development", icon: ReactNativeDevelopment, isSvg: true },
          { label: "Xamarin/MAUI Development", icon: XamarinMAUIDevelopment, isSvg: true },
          { label: "Mobile Apps Migration", icon: mobileAppMigration, isSvg: true }
        ],
        techStack: [
          { label: "Kotlin", image: kotlinlogo },
          { label: "Dart", image: dartlogo },
          { label: "Swift", image: swiftlogo },
          { label: "MAUI/.NET Standard", image: netlogo },
          { label: "Objective-C", image: objectiveClogo },
          { label: "Express js", image: exlogo },
          { label: "Java", image: javalogo },
          { label: "C#", image: cSharplogo },
          { label: "FireBase#", image: firebaselogo }
        ]
      },
      {
        title: "Cloud Services",
        offeredServices: [
          { label: "AWS Solutions", icon: cloudServices, isSvg: true },
          { label: "Azure Integration", icon: awsServices, isSvg: true },
          { label: "GCP Services", icon: GCPServices, isSvg: true },
          { label: "Azure Services", icon: AzureServices, isSvg: true }
        ],
        techStack: [
          { label: "AWS (Amazon Web Services)", image: awslogo },
          { label: "Microsoft Azure", image: microsoftazurelogo },
          { label: "GCP ", image: gcplogo },
          { label: "IBM Cloud ", image: ibmcloudlogo },
          { label: "Oracle Cloud", image: oraclecloudlogo },
          { label: "Serverless Computing", image: exlogo },
          { label: "Virtual Machines", image: virtualmachinelogo },
          { label: "Cloud Databases", image: clouddatabaselogo },
          { label: "Cloud Storage (S3, Blob)", image: cloudstoragelogo },
          { label: "Cloud Monitoring and Analytics", image: cloudmonitoringanalyticslogo }
        ]
      },
      {
        title: "Quality Assurance",
        offeredServices: [
          { label: "Salesforce Testing", icon: SalesforceTesting, isSvg: true },
          { label: "Cloud Services QA", icon: CloudServicesQA, isSvg: true },
          { label: "Mobile Apps QA", icon: MobileAppsQA, isSvg: true },
          { label: "Web Development QA", icon: WebDevelopmentQA, isSvg: true },
          { label: "CI/CD and DevOps Testing", icon: CICDandDevOpsTesting, isSvg: true },
          { label: "Performance and Security Testing", icon: PerformanceandSecurityTesting, isSvg: true }
        ],
        techStack: [
          { label: "Selenium", image: seleniumlogo },
          { label: "JUnit", image: junitlogo },
          { label: "TestNG", image: testnglogo },
          { label: "Postman", image: postmanlogo },
          { label: "Jenkins", image: Jenkinslogo },
          { label: "Appium", image: appiumlogo },
          { label: "Cypress", image: cypresslogo },
          { label: "QTest", image: qtestlogo },
          { label: "Bugzilla", image: bugzillalogo },
          { label: "JIRA", image: jiralogo }
        ]
      },
      {
        title: "Salesforce",
        offeredServices: [
          { label: "Salesforce Development", icon: SalesforceDevelopment, isSvg: true },
          { label: "Apex Programming", icon: ApexProgramming, isSvg: true },
          { label: "Salesforce Lightning Web Components (LWC)", icon: SalesforceLWC, isSvg: true },
          { label: "Salesforce Integration", icon: SalesforceIntegration, isSvg: true },
          { label: "Salesforce Custom Objects & Fields", icon: SalesforceCustomObjectsFields, isSvg: true },
          { label: "Salesforce Data Migration", icon: SalesforceDataMigration, isSvg: true }
        ],
        techStack: [
          { label: "LWC", image: lwclogo },
          { label: "Apex", image: apexlogo },
          { label: "Salesforce APIs", image: salesforceAPIlogo },
          { label: "Salesforce Lightning Experience", image: SalesforceLightingExperience },
          { label: "Visualforce", image: visualforcelogo },
          { label: "Salesforce Integration", image: salesforceintegrationlogo },
          { label: "Salesforce Customization", image: Salesforcecustomizationlogo },
          { label: "Salesforce Mobile SDK", image: salesforceSDKlogo },
          { label: "Salesforce Data Loader", image: salesforcesDataloaderlogo },
          { label: "Salesforce App Exchange Apps", image: salesforceappexchangelogo }
        ]
      },
      {
        title: "CI/CD DevOps",
        offeredServices: [
          { label: "Cloud DevOps Services", icon: CloudDevOpsServices, isSvg: true },
          { label: "AWS Devops Services", icon: AWSDevopsServices, isSvg: true },
          { label: "GCP Devops Services", icon: GCPDevopsServices, isSvg: true },
          { label: "Azure Devops Services", icon: AzureDevopsServices, isSvg: true }
        ],
        techStack: [
          { label: "Jenkins", image: jenkinslogo },
          { label: "GitLab CI/CD", image: gitlablogo },
          { label: "CircleCI", image: circlecilogo },
          { label: "Travis CI", image: TravisCILogo },
          { label: "Azure DevOps", image: awsCodePipelinelogo },
          { label: "GitHub Actions", image: githubActionslogo },
          { label: "AWS CodePipeline", image: azuredevopslogo },
          { label: "Docker & Kubernetes", image: dockerkuberneteslogo },
          { label: "Terraform", image: terraformlogo },
          { label: "Helm Charts", image: helmChartslogo }
        ]
      }
    ]
  }
]

const currentPath = computed(() => route.path)
const isMobile = computed(() => windowWidth.value <= 820)

// Hook for icon color based on background
const useIconColorByBackground = () => {
  const iconColor = ref('black')

  const calculateBrightness = () => {
    if (typeof window === 'undefined') return
    const bg = getComputedStyle(document.body).backgroundColor
    const rgb = bg.match(/\d+/g)?.map(Number)

    if (!rgb || rgb.length < 3) return

    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000
    iconColor.value = brightness > 125 ? 'black' : 'white'
  }

  onMounted(() => {
    calculateBrightness()
    window.addEventListener('resize', calculateBrightness)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', calculateBrightness)
  })

  return iconColor
}

const fallbackColor = useIconColorByBackground()
const finalColor = computed(() => props.iconColor || fallbackColor.value)

const toggleMenu = () => {
  if (menuOpen.value) {
    menuOpen.value = false
    mobileTechMenuOpen.value = false
    mobileOpenTechSub.value = null
  } else {
    menuOpen.value = true
  }
}

const closeMenu = () => {
  menuOpen.value = false
  mobileTechMenuOpen.value = false
  mobileOpenTechSub.value = null
}

const handleMobileSectionClick = (section) => {
  if (section.name === 'Technology') {
    showTechSubmenu.value = true
  } else {
    router.push(section.path)
    menuOpen.value = false
  }
}

const navigateToTech = (title) => {
  router.push(getTechnologyPath(title))
  menuOpen.value = false
  showTechSubmenu.value = false
}

const navigateToService = (title, section) => {
  router.push(getTechnologyPath(title, section))
  menuOpen.value = false
  mobileOpenTechSub.value = null
  showTechSubmenu.value = false
}

const handleMouseLeave = (section) => {
  if (section.name === 'Technology' && !isMobile.value) {
    dropdownCloseTimeout.value = setTimeout(() => {
      technologyDropdownOpen.value = false
      openTechSub.value = null
    }, 500)
  }
}

const handleMouseEnter = (section) => {
  if (section.name === 'Technology' && !isMobile.value) {
    if (dropdownCloseTimeout.value) {
      clearTimeout(dropdownCloseTimeout.value)
      dropdownCloseTimeout.value = null
    }
    technologyDropdownOpen.value = true
    openTechSub.value = 0
  }
}

const handleNavClick = (e, section) => {
  if (section.name === 'Technology') {
    e.preventDefault()
    if (isMobile.value) {
      mobileTechMenuOpen.value = true
      mobileOpenTechSub.value = null
    } else {
      technologyDropdownOpen.value = true
      openTechSub.value = null
    }
  }
}

const handleResize = () => {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (dropdownCloseTimeout.value) {
    clearTimeout(dropdownCloseTimeout.value)
  }
})
</script>

<style scoped>
.dashboard-header {
  position: absolute;
  top: 17.08px;
  left: 49.11px;
  width: 1514px;
  max-width: 100%;
  height: 50px;
  transform: rotate(-0deg);
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 0;
  z-index: 999;
  background-color: transparent;
  color: white;
  flex-wrap: wrap;
  gap: 4rem;
}

.header-center {
  display: flex;
  align-items: center;
  gap: 40px;
}

.left-section {
  display: flex;
  align-items: center;
}

.logo-container {
  display: flex;
  align-items: center;
}

.footer__logo .logo {
  height: 60px;
  width: auto;
}

/* Navigation */
.nav-links {
  display: flex;
  gap: 48px;
}

.nav-links a {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 24px;
  text-decoration: none;
  color: #ffffff;
  transition: all 0.3s ease;
  opacity: 1;
}

.nav-links:hover a {
  opacity: 0.5;
}

.nav-links:hover a:hover,
.nav-links a.active {
  opacity: 1;
}

.nav-links a {
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -2px;
  left: 0;
  background-color: #A9F66C;
  transition: width 0.3s ease-in-out;
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-link.active {
  color: #A9F66C;
  font-weight: bold;
}

.nav-link.active::after {
  width: 100%;
}

.nav-link::after {
  width: 100%;
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -2px;
  left: 0;
  background-color: #A9F66C;
  transition: width 0.3s ease-in-out;
}

.nav-links a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -2px;
  left: 0;
  background-color: #A9F66C;
  transition: width 0.3s ease-in-out;
}

.dropdown-link.active {
  color: #A9F66C !important;
  font-weight: bold;
}

.nav-links a:hover {
  color: #A7F46A;
}

.nav-links .dropdown-link {
  color: #000;
}

/* Right-side icons and menu */
.right-icons {
  display: flex;
  align-items: center;
  gap: 0;
}

.social-icons-wrapper {
  display: flex;
  align-items: center;
  gap: 16px;
}

.menu-toggle {
  display: none;
  cursor: pointer;
}

.services-arrow-icon {
  margin-left: 6px;
  font-size: 12px;
  display: none;
  cursor: pointer;
}

.nav-link-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-item {
  position: relative;
}

/* Dropdown menu */
.has-dropdown {
  position: relative;
  z-index: 1000;
}

.dropdown-menu.technology-dropdown-menu {
  position: fixed;
  top: 4rem;
  left: 0;
  width: 100vw;
  height: 100vh;
    padding: 0 18rem;
  background: #fff;
  opacity: 1;
  color: rgba(1, 30, 48);
  z-index: 9999;
  min-width: 100vw;
  max-height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  box-shadow: 0 0 40px 0 rgba(0,0,0,0.08);
}

.has-dropdown:hover .dropdown-menu {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  position: fixed;
  padding: 0 14rem;
  animation: showDropdown 3s ease forwards;
  z-index: 9999;
  height: 100vh;
  width: 100vw;
    background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

@keyframes showDropdown {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-link {
  animation: dropItem 0.3s ease both;
  opacity: 0;
}

@keyframes dropItem {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-link:nth-child(1) {
  animation-delay: 0.1s;
}

.dropdown-link:nth-child(2) {
  animation-delay: 0.2s;
}

.dropdown-link:nth-child(3) {
  animation-delay: 0.3s;
}

.dropdown-link:nth-child(4) {
  animation-delay: 0.4s;
}

.dropdown-link:nth-child(5) {
  animation-delay: 0.5s;
}

.has-dropdown:not(:hover) .dropdown-menu {
  animation: hideDropdown 0.5s ease forwards;
}

@keyframes hideDropdown {
  0% {
    opacity: 1;
    transform: translateY(0);
  }

  100% {
    opacity: 0;
    transform: translateY(-20px);
  }
}

.has-dropdown:not(:hover) .dropdown-link {
  animation: hideItem 0.3s ease both;
}

@keyframes hideItem {
  0% {
    opacity: 1;
    transform: translateY(0);
  }

  100% {
    opacity: 0;
    transform: translateY(-10px);
  }
}

.has-dropdown:not(:hover) .dropdown-link:nth-child(5) {
  animation-delay: 0.1s;
}

.has-dropdown:not(:hover) .dropdown-link:nth-child(4) {
  animation-delay: 0.2s;
}

.has-dropdown:not(:hover) .dropdown-link:nth-child(3) {
  animation-delay: 0.3s;
}

.has-dropdown:not(:hover) .dropdown-link:nth-child(2) {
  animation-delay: 0.4s;
}

.has-dropdown:not(:hover) .dropdown-link:nth-child(1) {
  animation-delay: 0.5s;
}

/* ...existing code... */
.newheader-submenu-list {
  padding-top: 1.5rem;
}

.newheader-submenu-list:hover .newheader-submenu-title {
  opacity: 0.5;
  transition: all 0.3s ease;
}

.newheader-submenu-title {
  font-weight: 500;
  font-size: 1.5rem;
  line-height: 1;
  color: #000;
  padding: 0.5rem 0;
  cursor: pointer;
  border-radius: 6px 0 0 6px;
  margin-bottom: 0;
  transition: all 0.3s ease;
  animation: submenuTitle 0.3s ease both;
  opacity: 1;
}

.newheader-submenu-title.nav-link.active,
.newheader-submenu-title:hover {
  opacity: 1 !important;
  color: #A9F66C;
}

.newheader-submenu-list:hover .newheader-submenu-title:hover {
  opacity: 1;
}

.newheader-submenu-title {
  margin: 0;
}

.newheader-tech-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 280px;
}

.newheader-tech-list {
  list-style: none;
  padding: 0 0 0 1rem;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.newheader-tech-list-item {
  display: flex;
  align-items: center;
  font-size: 1.01rem;
  color: #000;
  animation: dropItem 0.3s ease both;
  opacity: 0;
  padding: 0;
  margin: 0;
}

.newheader-tech-icon {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 24px;
  height: 24px;
  margin-right: 12px;
  flex-shrink: 0;
}

/* Using same timing as main dropdown items */
.newheader-tech-list-item:nth-child(1) {
  animation-delay: 0.1s;
}

.newheader-tech-list-item:nth-child(2) {
  animation-delay: 0.2s;
}

.newheader-tech-list-item:nth-child(3) {
  animation-delay: 0.3s;
}

.newheader-tech-list-item:nth-child(4) {
  animation-delay: 0.4s;
}

.newheader-tech-list-item:nth-child(5) {
  animation-delay: 0.5s;
}

.newheader-tech-list-item:nth-child(6) {
  animation-delay: 0.6s;
}

.newheader-tech-list-item:nth-child(7) {
  animation-delay: 0.7s;
}

.newheader-tech-list-item:nth-child(8) {
  animation-delay: 0.8s;
}

.newheader-tech-list-item:nth-child(9) {
  animation-delay: 0.9s;
}

.newheader-tech-list-item:nth-child(10) {
  animation-delay: 1s;
}

.newheader-tech-col-title {
  font-weight: 600;
  color: #000;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
  animation: showDropdown 1s ease forwards;
  opacity: 43% !Important;
  animation-delay: 0.1s;
  padding: 0 0 0 1rem;
}

.newheader-tech-multicol {
  display: flex;
  gap: 6rem;
  min-width: 480px;
  padding-left: 32px;
  justify-content: space-between;
  animation: showDropdown 1s ease forwards;
  opacity: 0;
  position: relative;
  top: 2rem;
  left: 6rem;
}

/* Ensure first submenu's content is visible immediately */
.has-dropdown:hover .dropdown-menu .newheader-tech-multicol {
  animation-delay: 0s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item {
  animation: dropItem 0.3s ease both;
}

/* First submenu items should appear immediately when dropdown opens */
.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(1) {
  animation-delay: 0.1s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(2) {
  animation-delay: 0.2s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(3) {
  animation-delay: 0.3s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(4) {
  animation-delay: 0.4s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(5) {
  animation-delay: 0.5s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(6) {
  animation-delay: 0.6s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(7) {
  animation-delay: 0.7s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(8) {
  animation-delay: 0.8s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(9) {
  animation-delay: 0.9s;
}

.has-dropdown:hover .dropdown-menu .newheader-tech-list-item:nth-child(10) {
  animation-delay: 1s;
}

.has-dropdown:not(:hover) .newheader-tech-multicol {
  animation: hideDropdown 0.5s ease forwards;
}

.has-dropdown:not(:hover) .newheader-tech-list-item {
  animation: hideItem 0.3s ease both;
}

.has-dropdown:not(:hover) .newheader-tech-list-item:nth-child(5) {
  animation-delay: 0.1s;
}

.has-dropdown:not(:hover) .newheader-tech-list-item:nth-child(4) {
  animation-delay: 0.2s;
}

.has-dropdown:not(:hover) .newheader-tech-list-item:nth-child(3) {
  animation-delay: 0.3s;
}

.has-dropdown:not(:hover) .newheader-tech-list-item:nth-child(2) {
  animation-delay: 0.4s;
}

.has-dropdown:not(:hover) .newheader-tech-list-item:nth-child(1) {
  animation-delay: 0.5s;
}

.has-dropdown:not(:hover) .newheader-tech-col-title {
  animation: hideDropdown 0.5s ease forwards;
}

/* Mobile styles */
@media screen and (max-width: 480px) {
  .dashboard-header {
    position: relative;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    max-width: 100vw;
    height: auto;
    min-height: 60px;
    padding: 1rem;
    transform: none;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    background-color: transparent;
    color: #000;
    gap: 0;
    z-index: 1000;
  }

  .header-center {
    display: flex;
    align-items: flex-start;
    gap: 0;
    align-self: flex-start;
  }

  .left-section {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    align-self: flex-start;
  }

  .logo {
    height: 40px;
    width: auto;
  }

  .right-icons {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    align-self: flex-start;
    gap: 8px;
    justify-content: flex-start;
    margin-left: auto;
  }

  .social-icons-wrapper {
    display: flex;
    align-items: center;
    order: 2;
  }

  .mobile-menu-wrapper {
    display: flex;
    align-items: center;
    order: 1;
    position: relative;
    width: auto;
    margin-left: 0;
  }

  .mobile-tech-submenu {
    color: #011E30;

  }

  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    top: 0;
    right: 0;
    padding: 2px;
    margin: 0;
    font-size: 1.5rem;
    color: #fff;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1001;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background-color: #fff;
    flex-direction: column;
    padding: 16px 24px;
    gap: 16px;
    z-index: 998;
  }

  .nav-links.open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 0%;
    left: -200px;
    width: max-content;
    min-width: 200px;
    background-color: #fff;
    border-radius: 8px;
    padding: 1rem;
    z-index: 998;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }

  .nav-links a {
    font-weight: 500;
    font-size: 1rem;
    color: #011E30;
    padding: 8px 1rem;
  }

  .has-dropdown .dropdown-menu {
    top: 2rem;
    left: 0rem;
  }

  .nav-links a:hover {
    color: #A7F46A;
  }

  .services-arrow-icon {
    display: inline;
    color: #000;
  }

  .services-arrow-icon:hover {
    color: #A7F46A;
  }

  .nav-link.bold {
    display: flex;
    align-items: center;
    color: #011E30;
    padding: 0 1rem;
    font-weight: 500;
  }

  .mobile-dropdown {
    position: static;
    width: 100%;
    background: #011E30;
    color: #222;
    border-radius: 12px;
    margin-top: 4px;
    margin-left: 12px;
    padding: 0.5rem 0.5rem 0.5rem 1rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
    display: flex;
    flex-direction: column;
    gap: 8px;
    z-index: 1002;
    animation: slideDown 0.2s ease;
    border-left: 3px solid #A7F46A;
  }

  .mobile-dropdown .dropdown-link {
    color: #222;
    background: none;
    border-radius: 8px;
    padding: 12px 10px 12px 18px;
    font-size: 1rem;
    font-weight: 500;
    transition: background 0.2s, color 0.2s;
    margin-left: 0.5rem;
    position: relative;
  }

  .mobile-dropdown .dropdown-link:hover {
    background: #011E30;
    color: #4caf50;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .nav-links .dropdown-link {
    color: #000;
  }

  .nav-links .dropdown-link a:hover {
    color: #A7F46A;
  }

  .mobile-only {
    display: flex !important;
  }

  .nav-link-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0;
  }

  .services-arrow-icon {
    margin-left: 6px;
    margin-top: 0;
    align-self: center;
  }

  .mobile-dropdown {
    margin-top: 4px;
  }
}

/* Mobile Technology Menu Styles */
.mobile-tech-dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  z-index: 1000;
  overflow-y: auto;
}

.mobile-tech-dropdown {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.mobile-tech-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  background-color: #011E30;
  z-index: 2;
}

.mobile-tech-logo {
  height: 30px;
  width: auto;
}

.mobile-tech-title {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 500;
}

.mobile-tech-back {
  background: none;
  border: none;
  color: #A9F66C;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  justify-content: flex-end;
}

.mobile-tech-close {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  display: none;
}

/* Removed mobile-tech-close as we're using menu-toggle instead */

.mobile-tech-list {
  padding: 0 1rem;
  overflow-y: auto;
  list-style: none;
}

.mobile-tech-item {
  margin-bottom: 0.5rem;
}

.mobile-tech-main {
  display: flex;
  align-items: center;
  padding: 1rem;
  color: #011E30;
  background-color: #011E300d;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color .2s;

}

.mobile-tech-main span:not(.mobile-tech-arrow) {
  flex: 1;
  cursor: pointer;
  padding: 8px 0;
}

.mobile-tech-main span:not(.mobile-tech-arrow):hover {
  color: #A9F66C;
}

.mobile-tech-arrow {
  padding: 8px 12px;
  cursor: pointer;
  margin-left: 12px;
  font-size: 1.5rem;
}

.mobile-tech-arrow:hover {
  color: #A7F46A;
}

.mobile-tech-icon {
  margin-right: 12px;
  display: inline-flex;
  align-items: center;
}

.mobile-tech-icon img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.mobile-only {
  display: none;
}

/* Tablet styles */
@media screen and (max-width: 768px) and (min-width: 481px) {
  .dashboard-header {
    position: relative;
    top: 0;
    left: 0;
    width: 100%;
    max-width: 100vw;
    height: auto;
    min-height: 60px;
    padding: 1rem 2rem;
    transform: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background-color: transparent;
    color: #000;
    gap: 0;
    z-index: 1000;
  }

  .header-center {
    display: flex;
    align-items: center;
    gap: 0;
    align-self: center;
  }

  .left-section {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    align-self: center;
  }

  .footer__logo .logo {
    height: 45px;
  }

  .right-icons {
    display: flex;
    flex-direction: column;
    align-items: center;
    align-self: center;
    gap: 8px;
    justify-content: center;
    margin-left: auto;
    /* position: relative; */
  }

  .social-icons-wrapper {
    display: flex;
    align-items: center;
    order: 2;
  }

  .mobile-menu-wrapper {
    display: flex;
    align-items: center;
    order: 1;
    position: relative;
    width: auto;
    margin-left: 0;
  }

  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    top: 0;
    right: 0;
    padding: 2px;
    margin: 0;
    font-size: 1.5rem;
    color: #fff;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1001;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background-color: #fff;
    flex-direction: column;
    padding: 16px 24px;
    gap: 16px;
    z-index: 998;
  }

  .nav-links.open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    width: 100%;
    background-color: #fff;
    border-radius: 8px;
    padding: 1rem 2rem;
    z-index: 998;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .nav-links.open a {
    color: #011E30;
    padding: 12px 0;
    border-bottom: 1px solid rgba(1, 30, 48, 0.1);
    font-size: 1rem;
  }

  .nav-links a:hover {
    color: #A7F46A;
  }

  .services-arrow-icon {
    display: inline;
    color: #000;
  }

  .services-arrow-icon:hover {
    color: #A7F46A;
  }

  .nav-link.bold {
    display: flex;
    align-items: center;
    color: #011E30;
    padding: 0 1rem;
    font-weight: 500;
  }

  .mobile-dropdown {
    position: static;
    width: 100%;
    background: #011E30;
    color: #222;
    border-radius: 12px;
    margin-top: 4px;
    margin-left: 12px;
    padding: 0.5rem 0.5rem 0.5rem 1rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
    display: flex;
    flex-direction: column;
    gap: 8px;
    z-index: 1002;
    animation: slideDown 0.2s ease;
    border-left: 3px solid #A7F46A;
  }

  .mobile-dropdown .dropdown-link {
    color: #222;
    background: none;
    border-radius: 8px;
    padding: 12px 10px 12px 18px;
    font-size: 1rem;
    font-weight: 500;
    transition: background 0.2s, color 0.2s;
    margin-left: 0.5rem;
    position: relative;
  }

  .mobile-dropdown .dropdown-link:hover {
    background: #011E30;
    color: #4caf50;
  }

  .nav-links .dropdown-link {
    color: #000;
  }

  .nav-links .dropdown-link a:hover {
    color: #A7F46A;
  }

  .mobile-only {
    display: flex !important;
  }

  .nav-link-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0;
  }

  .services-arrow-icon {
    margin-left: 6px;
    margin-top: 0;
    align-self: center;
  }
}

/* Small laptops */
@media screen and (max-width: 1024px) and (min-width: 769px) {
  .dashboard-header {
    left: 25px;
    width: calc(100% - 50px);
    gap: 2.5rem;
    padding: 0 1rem;
  }

  .nav-links {
    gap: 28px;
  }

  .nav-links a {
    font-size: 0.9rem;
  }

  .footer__logo .logo {
    height: 52px;
  }

  .dropdown-menu.technology-dropdown-menu {
    padding: 0 4rem;
  }

  .has-dropdown:hover .dropdown-menu {
    padding: 0 4rem;
  }

  .newheader-tech-multicol {
    gap: 3rem;
    left: 2rem;
    min-width: 400px;
  }

  .newheader-tech-col {
    min-width: 220px;
  }
}

/* Standard laptops */
@media screen and (max-width: 1440px) and (min-width: 1025px) {
  .dashboard-header {
    left: 35px;
    width: calc(100% - 70px);
    gap: 3rem;
  }

  .nav-links {
    gap: 36px;
  }

  .nav-links a {
    font-size: 0.95rem;
  }

  .footer__logo .logo {
    height: 56px;
  }

  .dropdown-menu.technology-dropdown-menu {
    padding: 0 8rem;
  }

  .has-dropdown:hover .dropdown-menu {
    padding: 0 8rem;
  }

  .newheader-tech-multicol {
    gap: 4rem;
    left: 3rem;
    min-width: 450px;
  }
}
</style>
