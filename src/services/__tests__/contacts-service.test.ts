import {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} from '../contacts-service';
import { api } from '../api';
import { IContact } from '../../types';

jest.mock('../api');

describe('Contacts Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getContacts', () => {
    it('debe obtener todos los contactos', async () => {
      const mockContacts: IContact[] = [
        {
          id: 1,
          name: 'Test Contact',
          email: 'test@test.com',
          created_at: '2024-01-01',
          updated_at: '2024-01-01',
        },
      ];

      (api.get as jest.Mock).mockResolvedValue({ data: mockContacts });

      const result = await getContacts();

      expect(api.get).toHaveBeenCalledWith('/contacts');
      expect(result).toEqual(mockContacts);
    });
  });

  describe('getContact', () => {
    it('debe obtener un contacto por ID', async () => {
      const mockContact: IContact = {
        id: 1,
        name: 'Test Contact',
        email: 'test@test.com',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
      };

      (api.get as jest.Mock).mockResolvedValue({ data: mockContact });

      const result = await getContact(1);

      expect(api.get).toHaveBeenCalledWith('/contacts/1');
      expect(result).toEqual(mockContact);
    });
  });

  describe('createContact', () => {
    it('debe crear un nuevo contacto', async () => {
      const newContact = {
        name: 'New Contact',
        email: 'new@test.com',
      };

      const mockCreated: IContact = {
        id: 1,
        ...newContact,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
      };

      (api.post as jest.Mock).mockResolvedValue({ data: mockCreated });

      const result = await createContact(newContact);

      expect(api.post).toHaveBeenCalledWith('/contacts', newContact);
      expect(result).toEqual(mockCreated);
    });
  });

  describe('updateContact', () => {
    it('debe actualizar un contacto existente', async () => {
      const updateData = {
        name: 'Updated Contact',
      };

      const mockUpdated: IContact = {
        id: 1,
        name: 'Updated Contact',
        email: 'test@test.com',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
      };

      (api.put as jest.Mock).mockResolvedValue({ data: mockUpdated });

      const result = await updateContact(1, updateData);

      expect(api.put).toHaveBeenCalledWith('/contacts/1', updateData);
      expect(result).toEqual(mockUpdated);
    });
  });

  describe('deleteContact', () => {
    it('debe eliminar un contacto', async () => {
      (api.delete as jest.Mock).mockResolvedValue({});

      await deleteContact(1);

      expect(api.delete).toHaveBeenCalledWith('/contacts/1');
    });
  });
});

