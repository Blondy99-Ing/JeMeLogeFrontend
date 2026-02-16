import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PropertyForm = ({ property = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: property?.title || '',
    type: property?.type || '',
    price: property?.price || '',
    location: property?.location || '',
    address: property?.address || '',
    surface: property?.surface || '',
    rooms: property?.rooms || '',
    bedrooms: property?.bedrooms || '',
    bathrooms: property?.bathrooms || '',
    floor: property?.floor || '',
    description: property?.description || '',
    amenities: property?.amenities || [],
    images: property?.images || [],
    status: property?.status || 'Disponible',
    availableFrom: property?.availableFrom || '',
    contactPreference: property?.contactPreference || 'both'
  });

  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const typeOptions = [
    { value: '', label: 'Sélectionner un type' },
    { value: 'Appartement', label: 'Appartement' },
    { value: 'Maison', label: 'Maison' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Loft', label: 'Loft' },
    { value: 'Duplex', label: 'Duplex' }
  ];

  const statusOptions = [
    { value: 'Disponible', label: 'Disponible' },
    { value: 'Loué', label: 'Loué' },
    { value: 'En attente', label: 'En attente' }
  ];

  const contactOptions = [
    { value: 'phone', label: 'Téléphone uniquement' },
    { value: 'message', label: 'Messages uniquement' },
    { value: 'both', label: 'Téléphone et messages' }
  ];

  const amenitiesList = [
    'Balcon', 'Terrasse', 'Jardin', 'Parking', 'Cave', 'Ascenseur',
    'Climatisation', 'Chauffage', 'Cheminée', 'Piscine', 'Salle de sport',
    'Concierge', 'Sécurité', 'Fibre optique', 'Meublé', 'Animaux acceptés'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleAmenityChange = (amenity, checked) => {
    setFormData(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev?.amenities, amenity]
        : prev?.amenities?.filter(a => a !== amenity)
    }));
  };

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const imageFiles = files?.filter(file => file?.type?.startsWith('image/'));
    const newImages = imageFiles?.map(file => URL.createObjectURL(file));
    
    setFormData(prev => ({
      ...prev,
      images: [...prev?.images, ...newImages]?.slice(0, 10) // Limit to 10 images
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev?.images?.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) newErrors.title = 'Le titre est requis';
    if (!formData?.type) newErrors.type = 'Le type de bien est requis';
    if (!formData?.price || formData?.price <= 0) newErrors.price = 'Le prix doit être supérieur à 0';
    if (!formData?.location?.trim()) newErrors.location = 'La localisation est requise';
    if (!formData?.address?.trim()) newErrors.address = 'L\'adresse est requise';
    if (!formData?.surface || formData?.surface <= 0) newErrors.surface = 'La surface doit être supérieure à 0';
    if (!formData?.rooms || formData?.rooms <= 0) newErrors.rooms = 'Le nombre de pièces doit être supérieur à 0';
    if (!formData?.description?.trim()) newErrors.description = 'La description est requise';
    if (formData?.images?.length === 0) newErrors.images = 'Au moins une image est requise';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        id: property?.id || Date.now(),
        publishedDate: property?.publishedDate || new Date()?.toISOString(),
        views: property?.views || 0
      });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <h2 className="font-heading font-bold text-xl text-card-foreground">
          {property ? 'Modifier le bien' : 'Ajouter un nouveau bien'}
        </h2>
        <p className="text-muted-foreground mt-1">
          Remplissez les informations de votre propriété
        </p>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Input
            label="Titre de l'annonce"
            type="text"
            placeholder="Ex: Bel appartement 3 pièces centre-ville"
            value={formData?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            error={errors?.title}
            required
          />

          <Select
            label="Type de bien"
            options={typeOptions}
            value={formData?.type}
            onChange={(value) => handleInputChange('type', value)}
            error={errors?.type}
            required
          />

          <Input
            label="Prix mensuel (€)"
            type="number"
            placeholder="1200"
            value={formData?.price}
            onChange={(e) => handleInputChange('price', parseInt(e?.target?.value) || '')}
            error={errors?.price}
            required
          />

          <Input
            label="Surface (m²)"
            type="number"
            placeholder="75"
            value={formData?.surface}
            onChange={(e) => handleInputChange('surface', parseInt(e?.target?.value) || '')}
            error={errors?.surface}
            required
          />

          <Input
            label="Nombre de pièces"
            type="number"
            placeholder="3"
            value={formData?.rooms}
            onChange={(e) => handleInputChange('rooms', parseInt(e?.target?.value) || '')}
            error={errors?.rooms}
            required
          />

          <Input
            label="Chambres"
            type="number"
            placeholder="2"
            value={formData?.bedrooms}
            onChange={(e) => handleInputChange('bedrooms', parseInt(e?.target?.value) || '')}
          />

          <Input
            label="Salles de bain"
            type="number"
            placeholder="1"
            value={formData?.bathrooms}
            onChange={(e) => handleInputChange('bathrooms', parseInt(e?.target?.value) || '')}
          />

          <Input
            label="Étage"
            type="text"
            placeholder="2ème étage"
            value={formData?.floor}
            onChange={(e) => handleInputChange('floor', e?.target?.value)}
          />
        </div>

        {/* Location */}
        <div className="space-y-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">Localisation</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Input
              label="Ville/Quartier"
              type="text"
              placeholder="Paris 15ème"
              value={formData?.location}
              onChange={(e) => handleInputChange('location', e?.target?.value)}
              error={errors?.location}
              required
            />

            <Input
              label="Adresse complète"
              type="text"
              placeholder="123 Rue de la République, 75015 Paris"
              value={formData?.address}
              onChange={(e) => handleInputChange('address', e?.target?.value)}
              error={errors?.address}
              required
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">Description</h3>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-card-foreground">
              Description détaillée *
            </label>
            <textarea
              rows={6}
              placeholder={`Décrivez votre bien en détail...\n\nExemple:\nMagnifique appartement de 75m² situé au cœur du 15ème arrondissement.\nComposé de 3 pièces lumineuses avec balcon donnant sur cour arborée.\nCuisine équipée, salle de bain avec baignoire.\nProche métro et commerces.`}
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
            />
            {errors?.description && (
              <p className="text-sm text-error">{errors?.description}</p>
            )}
          </div>
        </div>

        {/* Amenities */}
        <div className="space-y-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">Équipements</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {amenitiesList?.map((amenity) => (
              <Checkbox
                key={amenity}
                label={amenity}
                checked={formData?.amenities?.includes(amenity)}
                onChange={(e) => handleAmenityChange(amenity, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="space-y-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">Photos</h3>
          
          {/* Image Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Icon name="Upload" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-card-foreground mb-2">
              Glissez vos images ici ou cliquez pour sélectionner
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Formats acceptés: JPG, PNG, WebP (max 10 images)
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef?.current?.click()}
              iconName="Plus"
              iconPosition="left"
            >
              Sélectionner des images
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {errors?.images && (
            <p className="text-sm text-error">{errors?.images}</p>
          )}

          {/* Image Preview */}
          {formData?.images?.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {formData?.images?.map((image, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={image}
                      alt={`Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    iconName="X"
                    iconSize={14}
                  />
                  {index === 0 && (
                    <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                      Photo principale
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">Paramètres avancés</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Select
              label="Statut"
              options={statusOptions}
              value={formData?.status}
              onChange={(value) => handleInputChange('status', value)}
            />

            <Input
              label="Disponible à partir du"
              type="date"
              value={formData?.availableFrom}
              onChange={(e) => handleInputChange('availableFrom', e?.target?.value)}
            />

            <Select
              label="Préférence de contact"
              options={contactOptions}
              value={formData?.contactPreference}
              onChange={(value) => handleInputChange('contactPreference', value)}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="sm:w-auto"
          >
            Annuler
          </Button>
          <Button
            type="submit"
            variant="default"
            iconName="Save"
            iconPosition="left"
            className="sm:w-auto"
          >
            {property ? 'Mettre à jour' : 'Publier le bien'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;