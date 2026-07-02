import { ref, watch, onMounted } from 'vue'
import type { Project, ChecklistItem } from '~/types/project'

export const useProjects = () => {
  const projects = ref<Project[]>([])
  const isLoaded = ref(false)

  const loadFromLocalStorage = () => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('portfolio-review-projects')
      if (data) {
        try {
          projects.value = JSON.parse(data)
        } catch (e) {
          console.error('Failed to parse projects data from localStorage:', e)
        }
      }
      isLoaded.value = true
    }
  }

  const saveToLocalStorage = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio-review-projects', JSON.stringify(projects.value))
    }
  }

  // watch for deep changes inside projects
  watch(projects, () => {
    if (isLoaded.value) {
      saveToLocalStorage()
    }
  }, { deep: true })

  onMounted(() => {
    loadFromLocalStorage()
  })

  const getProject = (id: string): Project | undefined => {
    return projects.value.find(p => p.id === id)
  }

  const createProject = (name: string, description: string, githubUrl?: string, memo?: string) => {
    const defaultItems: ChecklistItem[] = [
      { id: '1', label: '個人情報が含まれていない', checked: false, category: 'sensitive-info' },
      { id: '2', label: '会社情報が含まれていない', checked: false, category: 'sensitive-info' },
      { id: '3', label: '機密情報が含まれていない', checked: false, category: 'sensitive-info' },
      { id: '4', label: 'APIキーが含まれていない', checked: false, category: 'credentials' },
      { id: '5', label: 'トークンが含まれていない', checked: false, category: 'credentials' },
      { id: '6', label: 'Cookieが含まれていない', checked: false, category: 'credentials' },
      { id: '7', label: '環境変数ファイルがGit管理されていない', checked: false, category: 'files' },
      { id: '8', label: '.env がGit管理されていない', checked: false, category: 'files' },
      { id: '9', label: 'DBファイルがGit管理されていない', checked: false, category: 'files' },
      { id: '10', label: 'ログファイルがGit管理されていない', checked: false, category: 'files' },
      { id: '11', label: 'キャッシュファイルがGit管理されていない', checked: false, category: 'files' },
      { id: '12', label: '実画像がGit管理されていない', checked: false, category: 'files' },
      { id: '13', label: '実動画がGit管理されていない', checked: false, category: 'files' },
      { id: '14', label: 'node_modules がGit管理されていない', checked: false, category: 'files' },
      { id: '15', label: 'READMEに個人開発であることを明記している', checked: false, category: 'readme' },
      { id: '16', label: 'READMEに保証なしであることを明記している', checked: false, category: 'readme' },
      { id: '17', label: 'READMEにバックアップ推奨を明記している', checked: false, category: 'readme' },
      { id: '18', label: 'ライセンス表記を確認している', checked: false, category: 'license' },
      { id: '19', label: '.gitignore を確認している', checked: false, category: 'git' },
      { id: '20', label: '公開前に git status を確認している', checked: false, category: 'git' }
    ]

    const now = new Date().toISOString()
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      description,
      githubUrl: githubUrl || '',
      memo: memo || '',
      checklist: defaultItems,
      createdAt: now,
      updatedAt: now
    }

    projects.value.push(newProject)
    saveToLocalStorage()
    return newProject
  }

  const toggleChecklistItem = (projectId: string, itemId: string) => {
    const project = projects.value.find(p => p.id === projectId)
    if (project) {
      const item = project.checklist.find(i => i.id === itemId)
      if (item) {
        item.checked = !item.checked
        project.updatedAt = new Date().toISOString()
        saveToLocalStorage()
      }
    }
  }

  const deleteProject = (projectId: string) => {
    projects.value = projects.value.filter(p => p.id !== projectId)
    saveToLocalStorage()
  }

  const getProgress = (project: Project): number => {
    if (!project.checklist || !project.checklist.length) return 0
    const checkedCount = project.checklist.filter(item => item.checked).length
    return Math.round((checkedCount / project.checklist.length) * 100)
  }

  return {
    projects,
    isLoaded,
    getProject,
    createProject,
    toggleChecklistItem,
    deleteProject,
    getProgress
  }
}
