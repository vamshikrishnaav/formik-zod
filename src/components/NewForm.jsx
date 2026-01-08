import React from "react";
import { z } from "zod";
import { toFormikValidate } from "zod-formik-adapter";
import { Formik, Form, Field, ErrorMessage, FieldArray, FastField } from "formik";
import TestError from "./TestError"; 
import "./Form.css";


const userSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  channel: z.string().min(1, "Channel is required"),
  comments: z.string().min(1, "Comments are required"),
  addres: z.string().min(1, "Address is required"),
  social: z.object({
    facebook: z.string(),
    twitter: z.string(),
  }),
  phoneNumbers: z.array(z.string()),
  phNumbers: z.array(z.string()),
});

const initialValues = {
  name: "",
  email: "",
  channel: "",
  comments: "",
  addres: "",
  social: {
    facebook: "",
    twitter: "",
  },
  phoneNumbers: ["", ""],
  phNumbers: [""],
};
const savedValues = {
  name: "",
  email: "",
  channel: "",
  comments: "",
  addres: "",
  social: {
    facebook: "",
    twitter: "",
  },
  phoneNumbers: ["", ""],
  phNumbers: [""],
};

const onSubmit = (values) => {
  console.log("Form data", values);
};

const NewForm = () => {
  return (
    <Formik
      initialValues={initialValues}
      validate={toFormikValidate(userSchema)}
      onSubmit={onSubmit}
      validateOnChange={true}
      validateOnBlur={true}
      validateOnMount
    >
      {
        formik =>{
           console.log("formik",formik);
           
          return (
            

             <Form noValidate>
        <div className="form-control">
          <label htmlFor="name">Name</label>
          <Field type="text" id="name" name="name" placeholder="name" />
          <ErrorMessage name="name" component={TestError} />
        </div>

        <div className="form-control">
          <label htmlFor="email">Email</label>
          <Field type="text" name="email" placeholder="email" id="email" />
          <ErrorMessage name="email">
            {(msg) => <div className="error-text">{msg}</div>}
          </ErrorMessage>
        </div>

        <div className="form-control">
          <label htmlFor="channel">Channel</label>
          <Field type="text" name="channel" placeholder="channel" id="channel" />
          <ErrorMessage name="channel">
            {(msg) => <div className="error-text">{msg}</div>}
          </ErrorMessage>
        </div>

        <div className="form-control">
          <label htmlFor="comments">Comments</label>
          <Field as="textarea" name="comments" placeholder="comments" id="comments" />
          <ErrorMessage name="comments">
            {(msg) => <div className="error-text">{msg}</div>}
          </ErrorMessage>
        </div>

        <div className="form-control">
          <label htmlFor="addres">Address</label>
          <FastField name="addres">
            {(props) => {
              console.log('field render');
              
              const { field, meta } = props;
              return (
                <div className="address-field-wrapper">
                  <input type="text" id="addres" {...field} />
                  {meta.touched && meta.error ? <div className="error-text"> {meta.error} </div> : null}
                </div>
              );
            }}
          </FastField>
        </div>

        <div className="social">
          <label htmlFor="facebook">Facebook Profile</label>
          <Field type='text' id="facebook" name='social.facebook' />
        </div>
        <div className="social">
          <label htmlFor="twitter">Twitter Profile</label>
          <Field type='text' id="twitter" name='social.twitter' />
        </div>

        <div className="form-control">
          <label htmlFor="primaryph"> Primary phone number</label>
          <Field type='text' id="primaryph" name='phoneNumbers[0]' />
        </div>

        <div className="form-control">
          <label htmlFor="secondaryph"> Secondary phone number</label>
          <Field type='text' id="secondaryph" name='phoneNumbers[1]' />
        </div>

        <div className="form-control">
          <label htmlFor="phNumbers">phoneNumbers</label>
          <FieldArray name="phNumbers">
            {
              (fieldArrayProps) => {
                const { push, remove, form } = fieldArrayProps
                const { values } = form
                const { phNumbers } = values
                console.log('Form errors', form.errors);
                
                return <div>
                  {
                    phNumbers.map((phNumber, index) => (
                      <div key={index}>
                        <Field name={`phNumbers[${index}]`} />
                        {
                          index > 0 && (<button type="button" onClick={() => remove(index)}>-</button>)
                        }
                        
                        <button type="button" onClick={() => push('')}>+</button>
                      </div>
                    ))
                  }
                </div>
                
              }
            }
          </FieldArray>
        </div>

        <button type="submit" disabled={!formik.isValid}>Submit</button>
      </Form>
          )
        }
      }
     
    </Formik>
  );
};

export default NewForm;