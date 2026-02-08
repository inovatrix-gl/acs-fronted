'use client';

import { useState } from 'react';
import { Constraints } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Ruler, Mountain, Building, History, Home, Sun, Package, MapPin, X } from 'lucide-react';

interface ConstraintFormProps {
  onSubmit: (constraints: Constraints, projectName: string, projectDescription: string) => void;
  isLoading: boolean;
}

export function ConstraintForm({ onSubmit, isLoading }: ConstraintFormProps) {
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [squareFootage, setSquareFootage] = useState('');
  const [slope, setSlope] = useState('');
  const [zoning, setZoning] = useState('');
  const [historicRules, setHistoricRules] = useState(false);
  const [aduRequired, setAduRequired] = useState(false);
  const [passiveSolar, setPassiveSolar] = useState(false);
  const [materialInput, setMaterialInput] = useState('');
  const [materials, setMaterials] = useState<string[]>([]);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');

  const handleAddMaterial = () => {
    if (materialInput.trim() && !materials.includes(materialInput.trim())) {
      setMaterials([...materials, materialInput.trim()]);
      setMaterialInput('');
    }
  };

  const handleRemoveMaterial = (material: string) => {
    setMaterials(materials.filter(m => m !== material));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const constraints: Constraints = {
      budget: budget ? parseFloat(budget) : undefined,
      squareFootage: squareFootage ? parseFloat(squareFootage) : undefined,
      slope: slope ? parseFloat(slope) : undefined,
      zoning: zoning || undefined,
      historicRules,
      aduRequired,
      passiveSolar,
      materialPreferences: materials.length > 0 ? materials : undefined,
      location: city || state || country ? {
        city,
        state,
        country,
      } : undefined,
    };

    onSubmit(constraints, projectName, projectDescription);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>Project Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="projectName">Project Name *</Label>
            <Input
              id="projectName"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Hillside Residence"
              required
            />
          </div>
          <div>
            <Label htmlFor="projectDescription">Description</Label>
            <Input
              id="projectDescription"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Brief project description"
            />
          </div>
        </CardContent>
      </Card>

      {/* Budget & Size */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="h-5 w-5" />
            <span>Budget & Size</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="budget">Budget ($)</Label>
              <Input
                id="budget"
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="500000"
              />
            </div>
            <div>
              <Label htmlFor="squareFootage">Square Footage</Label>
              <Input
                id="squareFootage"
                type="number"
                value={squareFootage}
                onChange={(e) => setSquareFootage(e.target.value)}
                placeholder="2500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Site Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mountain className="h-5 w-5" />
            <span>Site Conditions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="slope">Slope (%)</Label>
            <Input
              id="slope"
              type="number"
              value={slope}
              onChange={(e) => setSlope(e.target.value)}
              placeholder="15"
              step="0.1"
            />
            <p className="text-xs text-slate-500 mt-1">0-100% grade</p>
          </div>
          <div>
            <Label htmlFor="zoning">Zoning Type</Label>
            <Input
              id="zoning"
              value={zoning}
              onChange={(e) => setZoning(e.target.value)}
              placeholder="R1, R2, Commercial, etc."
            />
          </div>
        </CardContent>
      </Card>

      {/* Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Home className="h-5 w-5" />
            <span>Requirements</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={historicRules}
              onChange={(e) => setHistoricRules(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300"
            />
            <div>
              <div className="flex items-center space-x-2">
                <History className="h-4 w-4" />
                <span className="font-medium">Historic District Rules</span>
              </div>
              <p className="text-xs text-slate-500">Subject to historic preservation requirements</p>
            </div>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={aduRequired}
              onChange={(e) => setAduRequired(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300"
            />
            <div>
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4" />
                <span className="font-medium">ADU Required</span>
              </div>
              <p className="text-xs text-slate-500">Accessory Dwelling Unit needed</p>
            </div>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={passiveSolar}
              onChange={(e) => setPassiveSolar(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300"
            />
            <div>
              <div className="flex items-center space-x-2">
                <Sun className="h-4 w-4" />
                <span className="font-medium">Passive Solar Design</span>
              </div>
              <p className="text-xs text-slate-500">Optimize for passive solar heating/cooling</p>
            </div>
          </label>
        </CardContent>
      </Card>

      {/* Materials */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Material Preferences</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              value={materialInput}
              onChange={(e) => setMaterialInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMaterial())}
              placeholder="e.g., wood, stone, glass"
            />
            <Button type="button" onClick={handleAddMaterial} variant="outline">
              Add
            </Button>
          </div>
          {materials.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {materials.map((material, index) => (
                <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                  <span>{material}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveMaterial(material)}
                    className="ml-1 hover:bg-slate-200 rounded"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Location</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="San Francisco"
              />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="California"
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="USA"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" size="lg" className="w-full" disabled={isLoading || !projectName}>
        {isLoading ? 'Analyzing...' : 'Run Analysis'}
      </Button>
    </form>
  );
}
