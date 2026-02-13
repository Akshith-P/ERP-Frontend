import { createContext, useContext, useEffect, useState } from 'react'
import {
  getDepartments,
  getDesignations,
  getSystemRoles
} from '../services/masterDataService'
import type { MasterData } from '../types/masterData'

interface MasterDataContextValue extends MasterData {
  loading: boolean
}

const MasterDataContext = createContext<MasterDataContextValue | null>(null)

export function MasterDataProvider ({
  children
}: {
  children: React.ReactNode
}) {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<MasterData>({
    departments: [],
    designations: [],
    systemRoles: []
  })

  useEffect(() => {
    const loadMasterData = async () => {
      try {
        const [departments, designations, systemRoles] =
          await Promise.all([
            getDepartments(),
            getDesignations(),
            getSystemRoles()
          ])

        setData({
          departments,
          designations,
          systemRoles
        })
      } finally {
        setLoading(false)
      }
    }

    loadMasterData()
  }, [])

  return (
    <MasterDataContext.Provider value={{ ...data, loading }}>
      {children}
    </MasterDataContext.Provider>
  )
}

export const useMasterData = () => {
  const ctx = useContext(MasterDataContext)
  if (!ctx) {
    throw new Error(
      'useMasterData must be used inside MasterDataProvider'
    )
  }
  return ctx
}